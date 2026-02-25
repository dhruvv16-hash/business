import os
import django

# Setup MUST happen before any other django-related imports
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'PanelMind.settings')
django.setup()

from rest_framework.test import APIRequestFactory, force_authenticate
from core.models import Project, Client, BOMTemplate, BOMItem, User
from core.views import ProjectViewSet

def run_test():
    print("Starting API-based Auto-BOM Verification...")
    
    factory = APIRequestFactory()
    user = User.objects.first()
    client = Client.objects.first()
    
    if not user or not client:
        print("FAILURE: No user or client found to run test.")
        return

    data = {
        "client": str(client.id),
        "name": "API Verification Project",
        "panel_type": 'HV Panel',
        "project_value": "1500000.00",
        "expected_delivery_date": "2026-05-01",
        "status": 'Design'
    }
    
    request = factory.post('/api/projects/', data, format='json')
    force_authenticate(request, user=user)
    view = ProjectViewSet.as_view({'post': 'create'})
    response = view(request)
    
    print(f"API Response Status: {response.status_code}")
    
    if response.status_code == 201:
        project_id = response.data['id']
        project = Project.objects.get(id=project_id)
        bom_items = BOMItem.objects.filter(project=project)
        print(f"Project Created. BOM Items generated: {bom_items.count()}")
        
        template = BOMTemplate.objects.get(panel_type='HV Panel')
        if bom_items.count() == template.items.count() and bom_items.count() > 0:
            print("SUCCESS: Auto-BOM generation working correctly.")
        else:
            print(f"FAILURE: Expected {template.items.count()} items, found {bom_items.count()}.")
    else:
        print(f"API Error: {response.data}")

if __name__ == "__main__":
    run_test()
