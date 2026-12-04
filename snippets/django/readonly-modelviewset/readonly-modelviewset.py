class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Product.objects.filter(is_active=True).select_related("category")
    serializer_class = ProductSerializer
    permission_classes = []  # Public read-only
    filterset_fields = ["category", "is_featured"]
    search_fields = ["name", "description"]
    ordering_fields = ["name", "price", "created_at"]
