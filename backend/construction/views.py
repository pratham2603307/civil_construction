from django.shortcuts import render
from rest_framework import generics
from .serializers import ProjectSerializer
# Create your views here.

class ProjectListView(generics.ListAPIView):
    serializer_class = ProjectSerializer

    def get_queryset(self):
        queryset = Project.objects.all()
        category = self.request.qyery_params.get('category')

        if category:
            queryset = queryset.filter(category=category)
        
        return queryset