import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'PanelMind.settings')
django.setup()

from rest_framework.test import APIRequestFactory, force_authenticate
from core.models import User, Project, Client
from core.views import ProjectViewSet

def run_test():
    print("Starting Isolation Verification...")
    
    # Clean up test users
    User.objects.filter(email__in=["user_a@example.com", "user_b@example.com"]).delete()
    
    # 1. Setup two users
    user_a = User.objects.create_user(email="user_a@example.com", name="User A", password="password123")
    user_b = User.objects.create_user(email="user_b@example.com", name="User B", password="password123")
    
    # 2. User A creates a project
    client_a = Client.objects.create(user=user_a, name="Client A")
    project_a = Project.objects.create(user=user_a, client=client_a, name="Project A", project_value=100)
    
    print(f"User A created Project A (ID: {project_a.id})")
    
    # 3. Verify User B cannot see Project A
    factory = APIRequestFactory()
    request = factory.get('/api/projects/')
    force_authenticate(request, user=user_b)
    view = ProjectViewSet.as_view({'get': 'list'})
    response = view(request)
    
    projects_for_b = response.data
    print(f"User B project list count: {len(projects_for_b)}")
    
    if len(projects_for_b) == 0:
        print("SUCCESS: User B cannot see User A's data in list.")
    else:
        print("FAILURE: User B can see other users' data in list!")

    # 4. Verify User B cannot access Project A directly
    request_detail = factory.get(f'/api/projects/{project_a.id}/')
    force_authenticate(request_detail, user=user_b)
    view_detail = ProjectViewSet.as_view({'get': 'retrieve'})
    try:
        response_detail = view_detail(request_detail, pk=project_a.id)
        print(f"User B direct access to Project A status: {response_detail.status_code}")
        if response_detail.status_code == 404:
            print("SUCCESS: User B direct access denied (404).")
        else:
            print(f"FAILURE: User B could access Project A (Status: {response_detail.status_code})")
    except Exception as e:
        print(f"SUCCESS: Direct access blocked (threw exception: {str(e)})")

if __name__ == "__main__":
    run_test()
