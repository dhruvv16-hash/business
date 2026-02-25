import requests
import uuid
import random
from datetime import datetime, timedelta
from django.conf import settings
from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Client, Component, Project, BOMTemplate, BOMItem, InventoryTransaction, SalesHistory, AIForecast, BOMTemplateItem
from .serializers import (
    ClientSerializer, ComponentSerializer, ProjectSerializer, 
    BOMTemplateSerializer, BOMItemSerializer, InventoryTransactionSerializer, 
    SalesHistorySerializer, AIForecastSerializer, BOMTemplateItemSerializer
)
from .production import ProductionIntelligence # Added import
from django.db import models

class DashboardStatsView(viewsets.ViewSet):
    permission_classes = [permissions.IsAuthenticated]
    
    def list(self, request):
        stats = {
            "revenue": 1250000,
            "projects": Project.objects.count(),
            "inventory": Component.objects.count(),
            "alerts": Component.objects.filter(current_stock__lte=models.F('reorder_level')).count()
        }
        return Response(stats)

class ProductionStatusView(viewsets.ViewSet):
    permission_classes = [permissions.IsAuthenticated]
    
    def list(self, request):
        intel = ProductionIntelligence()
        return Response({
            "stations": intel.get_station_status(),
            "metrics": intel.get_efficiency_metrics()
        })

class ClientViewSet(viewsets.ModelViewSet):
    serializer_class = ClientSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Client.objects.filter(user=self.request.user)

class ComponentViewSet(viewsets.ModelViewSet):
    serializer_class = ComponentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Component.objects.filter(user=self.request.user)

class ProjectViewSet(viewsets.ModelViewSet):
    serializer_class = ProjectSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Project.objects.filter(user=self.request.user).select_related('client')

    def perform_create(self, serializer):
        project = serializer.save()
        # Auto-generate BOM from template if matching panel_type exists
        try:
            template = BOMTemplate.objects.get(panel_type=project.panel_type)
            for item in template.items.all():
                BOMItem.objects.create(
                    project=project,
                    component=item.component,
                    quantity=item.quantity,
                    unit_price=item.component.historical_price # Use historical price as default
                )
        except BOMTemplate.DoesNotExist:
            pass

class DashboardStatsView(viewsets.ViewSet):
    permission_classes = [permissions.IsAuthenticated]

    def list(self, request):
        user = request.user
        projects = Project.objects.filter(user=user)
        components = Component.objects.filter(user=user)
        forecasts = AIForecast.objects.filter(models.Q(user=user) | models.Q(user__isnull=True)).order_by('month')

        total_revenue = sum(float(p.project_value) for p in projects)
        active_projects = projects.filter(status__in=['Design', 'Assembly', 'Wiring', 'Testing']).count()
        inventory_value = sum(float(c.current_stock) * (float(c.historical_price) or 0) for c in components)

        data = {
            "revenue": total_revenue,
            "active_projects": active_projects,
            "inventory_value": inventory_value,
            "projects": ProjectSerializer(projects[:5], many=True, context={'request': request}).data, # Recent projects
            "forecasts": AIForecastSerializer(forecasts, many=True).data
        }
        return Response(data)

class BOMTemplateViewSet(viewsets.ModelViewSet):
    queryset = BOMTemplate.objects.all()
    serializer_class = BOMTemplateSerializer
    permission_classes = [permissions.IsAuthenticated]

class BOMTemplateItemViewSet(viewsets.ModelViewSet):
    queryset = BOMTemplateItem.objects.all()
    serializer_class = BOMTemplateItemSerializer
    permission_classes = [permissions.IsAuthenticated]

class BOMItemViewSet(viewsets.ModelViewSet):
    queryset = BOMItem.objects.all()
    serializer_class = BOMItemSerializer
    permission_classes = [permissions.IsAuthenticated]

class InventoryTransactionViewSet(viewsets.ModelViewSet):
    queryset = InventoryTransaction.objects.all()
    serializer_class = InventoryTransactionSerializer
    permission_classes = [permissions.IsAuthenticated]

class SalesHistoryViewSet(viewsets.ModelViewSet):
    queryset = SalesHistory.objects.all()
    serializer_class = SalesHistorySerializer
    permission_classes = [permissions.IsAuthenticated]

class AIForecastViewSet(viewsets.ModelViewSet):
    queryset = AIForecast.objects.all()
    serializer_class = AIForecastSerializer
    permission_classes = [permissions.IsAuthenticated]

    @action(detail=False, methods=['post'])
    def trigger_prediction(self, request):
        AI_SERVICE_URL = "http://localhost:8001/predict/panel-demand"
        try:
            payload = {
                "industry": request.data.get("industry", "Energy"),
                "panel_type": request.data.get("panel_type", "HV"),
                "month": request.data.get("month", 3)
            }
            response = requests.post(AI_SERVICE_URL, json=payload, timeout=5)
            response.raise_for_status()
            prediction_data = response.json()
            
            forecast = AIForecast.objects.create(
                month=datetime.now().date().replace(day=1) + timedelta(days=32),
                panel_type=payload["panel_type"],
                predicted_panel_demand=prediction_data["predicted_demand"],
                model_name=prediction_data["model"]
            )
            return Response(AIForecastSerializer(forecast).data)
        except Exception as e:
            return Response({"error": str(e)}, status=500)

class SystemViewSet(viewsets.ViewSet):
    permission_classes = [permissions.IsAuthenticated]

    @action(detail=False, methods=['post'])
    def seed_data(self, request):
        """Seed the database with initial demo data for the current user."""
        user = request.user
        if Client.objects.filter(user=user).exists():
            return Response({"message": "Database already has data for this user"}, status=status.HTTP_400_BAD_REQUEST)

        # Create Clients
        clients = [
            Client.objects.create(user=user, name="Tata Steel", industry="Manufacturing", credit_limit=5000000),
            Client.objects.create(user=user, name="Reliance Energy", industry="Power", credit_limit=10000000),
            Client.objects.create(user=user, name="L&T Construction", industry="Infrastructure", credit_limit=7500000),
        ]

        # Create Components
        components = [
            Component.objects.create(user=user, name="ABB SACE T6N", category="Switchgear", current_stock=24, reorder_level=10, historical_price=45000),
            Component.objects.create(user=user, name="Copper Busbar 20x5", category="Copper", current_stock=85, reorder_level=30, historical_price=850, unit="kg"),
            Component.objects.create(user=user, name="Schneider Circuit Breaker", category="Switchgear", current_stock=15, reorder_level=5, historical_price=12000),
        ]

        # Create Projects
        for i in range(5):
            Project.objects.create(
                user=user,
                client=random.choice(clients),
                name=f"Power Panel #{100+i}",
                panel_type="HV Panel" if i % 2 == 0 else "MCC Panel",
                project_value=random.randint(500000, 2000000),
                status=random.choice(['Design', 'Assembly', 'Wiring', 'Testing'])
            )

        # Create BOM Templates
        hv_template = BOMTemplate.objects.create(user=user, panel_type=f"HV Panel - {user.id}", description="Standard High Voltage Panel", base_margin=25.0)
        mcc_template = BOMTemplate.objects.create(user=user, panel_type=f"MCC Panel - {user.id}", description="Motor Control Center Panel", base_margin=20.0)

        # Create BOM Template Items
        for template in [hv_template, mcc_template]:
            for comp in components:
                BOMTemplateItem.objects.create(
                    template=template,
                    component=comp,
                    quantity=random.randint(1, 5)
                )

        return Response({"message": "Demo data seeded successfully"})
