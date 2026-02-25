from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    ClientViewSet, ComponentViewSet, ProjectViewSet, 
    BOMTemplateViewSet, BOMItemViewSet, InventoryTransactionViewSet, 
    SalesHistoryViewSet, AIForecastViewSet, SystemViewSet,
    DashboardStatsView, ProductionStatusView, BOMTemplateItemViewSet
)
from .auth_views import (
    RegisterView, CustomTokenObtainPairView, CustomTokenRefreshView, LogoutView, UserInfoView,
    ForgotPasswordView, ResetPasswordView
)

router = DefaultRouter()
router.register(r'clients', ClientViewSet, basename='client')
router.register(r'components', ComponentViewSet, basename='component')
router.register(r'projects', ProjectViewSet, basename='project')
router.register(r'bom-templates', BOMTemplateViewSet, basename='bom-template')
router.register(r'bom-template-items', BOMTemplateItemViewSet, basename='bom-template-item')
router.register(r'bom-items', BOMItemViewSet, basename='bom-item')
router.register(r'inventory-transactions', InventoryTransactionViewSet, basename='inventory-transaction')
router.register(r'sales-history', SalesHistoryViewSet, basename='sales-history')
router.register(r'forecasts', AIForecastViewSet, basename='forecast')
router.register(r'dashboard-stats', DashboardStatsView, basename='dashboard-stats')
router.register(r'production-status', ProductionStatusView, basename='production-status')
router.register(r'system', SystemViewSet, basename='system')

urlpatterns = [
    path('', include(router.urls)),
    path('auth/register/', RegisterView.as_view(), name='auth_register'),
    path('auth/login/', CustomTokenObtainPairView.as_view(), name='auth_login'),
    path('auth/refresh/', CustomTokenRefreshView.as_view(), name='auth_refresh'),
    path('auth/logout/', LogoutView.as_view(), name='auth_logout'),
    path('auth/me/', UserInfoView.as_view(), name='auth_me'),
    path('auth/forgot-password/', ForgotPasswordView.as_view(), name='auth_forgot_password'),
    path('auth/reset-password/', ResetPasswordView.as_view(), name='auth_reset_password'),
]
