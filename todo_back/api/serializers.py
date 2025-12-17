# from rest_framework.serializers import *
from .models import *
from rest_framework import serializers
from django.utils.translation import get_language

class TodoReadDeleteSerializer(serializers.ModelSerializer):
    title = serializers.SerializerMethodField()
    description = serializers.SerializerMethodField()
    class Meta:
        model = Todo
        fields = ['id', 'title', 'description', 'date']

    def get_title(self,obj):
        lang = get_language()
        return getattr(obj, f"title_{lang}",obj.title_uz)

    def get_description(self,obj):
        lang = get_language()
        return getattr(obj, f"description_{lang}",obj.description_uz)

class TodoCreateUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Todo
        fields = ['id',"title_uz","title_ru","description_uz","description_ru","date"]

