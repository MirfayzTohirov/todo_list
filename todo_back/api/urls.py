from .views import *
from django.urls import path

urlpatterns = [
    path("todos/", TodoList.as_view(), name="list"),
    path("todos/update/<int:pk>", TodoUpdate.as_view(), name="update"),
    path("todos/delete/<int:pk>", TodoDelete.as_view(), name="delete")
]