from django.db import models

# Create your models here.
class Todo(models.Model):
    title_uz = models.CharField(max_length=250, blank=True, null=True)
    title_ru = models.CharField(max_length=250, blank=True, null=True)
    description_uz = models.TextField(blank=True, null=True)
    description_ru = models.TextField(blank=True, null=True)
    date = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.title