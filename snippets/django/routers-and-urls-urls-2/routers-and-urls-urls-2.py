# config/urls.py
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/v1/", include("apps.orders.urls")),
    path("api/v1/", include("apps.users.urls")),
    path("api/auth/", include("rest_framework_simplejwt.urls")),
]
