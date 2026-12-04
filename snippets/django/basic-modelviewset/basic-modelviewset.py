# apps/orders/views.py
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Order
from .serializers import (
    OrderListSerializer,
    OrderDetailSerializer,
    OrderCreateSerializer,
    OrderStatusUpdateSerializer,
)
from .services import OrderService


class OrderViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    filterset_fields = ["status"]
    search_fields = ["notes", "shipping_address"]
    ordering_fields = ["created_at", "total", "status"]
    ordering = ["-created_at"]

    def get_serializer_class(self):
        if self.action == "list":
            return OrderListSerializer
        if self.action == "retrieve":
            return OrderDetailSerializer
        if self.action == "create":
            return OrderCreateSerializer
        return OrderDetailSerializer

    def get_queryset(self):
        # Tenant isolation — always scope to current user
        return (
            Order.objects
            .filter(customer=self.request.user)
            .select_related("customer")
            .prefetch_related("items")
        )

    def perform_create(self, serializer):
        service = OrderService()
        order = service.create_order(
            customer=self.request.user,
            data=serializer.validated_data,
        )
        return order

    @action(detail=True, methods=["post"])
    def cancel(self, request, pk=None):
        order = self.get_object()
        serializer = OrderStatusUpdateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        service = OrderService()
        result = service.cancel_order(order, reason=serializer.validated_data.get("reason"))
        return Response(OrderDetailSerializer(result).data)

    @action(detail=False, methods=["get"])
    def summary(self, request):
        """Custom endpoint: /orders/summary/"""
        queryset = self.get_queryset()
        return Response({
            "total": queryset.count(),
            "pending": queryset.filter(status="pending").count(),
            "total_revenue": sum(o.total for o in queryset.filter(status="delivered")),
        })
