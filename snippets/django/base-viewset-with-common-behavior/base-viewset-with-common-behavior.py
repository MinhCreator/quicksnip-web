# apps/core/views.py
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated


class BaseModelViewSet(viewsets.ModelViewSet):
    """All viewsets inherit from this to enforce tenant isolation."""
    permission_classes = [IsAuthenticated]
    owner_field = "customer"  # Override in subclasses

    def get_queryset(self):
        return self.model.objects.filter(**{self.owner_field: self.request.user})
