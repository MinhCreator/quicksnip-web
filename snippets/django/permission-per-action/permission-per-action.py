class OrderViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]

    def get_permissions(self):
        if self.action == "list":
            return [IsAuthenticated()]
        if self.action == "destroy":
            return [IsAuthenticated(), IsRole("admin")]
        if self.action == "cancel":
            return [IsAuthenticated(), IsOwnerOrReadOnly()]
        return [IsAuthenticated()]
