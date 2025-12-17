from django.contrib import admin
from django.urls import path, include, re_path
from django.conf.urls.static import static
from config import settings

urlpatterns = [
    re_path(r'^(?P<lang>uz|ru)/', include("api.urls")),
    path('admin/', admin.site.urls),
    path('', include("api.urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
