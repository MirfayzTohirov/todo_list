from .models import *
from rest_framework.generics import *
from .serializers import *

# Create your views here.
class TodoList(ListCreateAPIView):
    queryset = Todo.objects.all()
    serializer_class = TodoCreateUpdateSerializer

    def get_serializer_class(self):
        if self.request.method == "POST":
            return TodoCreateUpdateSerializer
        return TodoReadDeleteSerializer

class TodoUpdate(UpdateAPIView):
    queryset = Todo.objects.all()
    serializer_class = TodoCreateUpdateSerializer

class TodoDelete(DestroyAPIView):
    queryset = Todo.objects.all()
    serializer_class = TodoReadDeleteSerializer