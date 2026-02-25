from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth import get_user_model
from .models import Client, Component, Project, BOMTemplate, BOMItem, InventoryTransaction, SalesHistory, AIForecast, BOMTemplateItem

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'email', 'name', 'password')
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    username_field = 'email'

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields[self.username_field] = serializers.EmailField()
        if 'username' in self.fields:
            del self.fields['username']

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token['email'] = user.email
        return token


class ClientSerializer(serializers.ModelSerializer):
    user = serializers.HiddenField(default=serializers.CurrentUserDefault())
    class Meta:
        model = Client
        fields = '__all__'

class ComponentSerializer(serializers.ModelSerializer):
    user = serializers.HiddenField(default=serializers.CurrentUserDefault())
    class Meta:
        model = Component
        fields = '__all__'

class ProjectSerializer(serializers.ModelSerializer):
    user = serializers.HiddenField(default=serializers.CurrentUserDefault())
    client_name = serializers.ReadOnlyField(source='client.name')
    class Meta:
        model = Project
        fields = '__all__'

class BOMTemplateItemSerializer(serializers.ModelSerializer):
    component_name = serializers.ReadOnlyField(source='component.name')
    unit = serializers.ReadOnlyField(source='component.unit')
    class Meta:
        model = BOMTemplateItem
        fields = '__all__'

class BOMTemplateSerializer(serializers.ModelSerializer):
    items = BOMTemplateItemSerializer(many=True, read_only=True)
    class Meta:
        model = BOMTemplate
        fields = '__all__'

class BOMItemSerializer(serializers.ModelSerializer):
    component_name = serializers.ReadOnlyField(source='component.name')
    class Meta:
        model = BOMItem
        fields = '__all__'

class InventoryTransactionSerializer(serializers.ModelSerializer):
    component_name = serializers.ReadOnlyField(source='component.name')
    class Meta:
        model = InventoryTransaction
        fields = '__all__'

class SalesHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = SalesHistory
        fields = '__all__'

class AIForecastSerializer(serializers.ModelSerializer):
    class Meta:
        model = AIForecast
        fields = '__all__'
