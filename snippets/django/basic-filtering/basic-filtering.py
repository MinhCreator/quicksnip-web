# apps/orders/views.py
class OrderViewSet(viewsets.ModelViewSet):
    filter_backends = [
        DjangoFilterBackend,
        filters.SearchFilter,
        filters.OrderingFilter,
    ]
    filterset_fields = ["status", "customer__email"]
    search_fields = ["notes", "shipping_address", "customer__email"]
    ordering_fields = ["created_at", "total", "status"]
    ordering = ["-created_at"]
