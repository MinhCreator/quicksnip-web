# apps/health/views.py
from django.db import connection
from django.http import JsonResponse
from django.views import View


class HealthCheckView(View):
    def get(self, request):
        health = {"status": "ok", "version": "1.0.0"}

        # Database check
        try:
            with connection.cursor() as cursor:
                cursor.execute("SELECT 1")
            health["database"] = "ok"
        except Exception as e:
            health["database"] = "error"
            health["status"] = "degraded"

        return JsonResponse(health)
