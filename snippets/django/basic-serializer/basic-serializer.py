# apps/orders/serializers.py
from rest_framework import serializers
from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):
    subtotal = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

    class Meta:
        model = OrderItem
        fields = ["id", "product_name", "quantity", "unit_price", "subtotal"]
        read_only_fields = ["id"]


class OrderListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for list views."""
    customer_email = serializers.EmailField(source="customer.email", read_only=True)
    item_count = serializers.IntegerField(source="items.count", read_only=True)

    class Meta:
        model = Order
        fields = ["id", "customer_email", "status", "total", "item_count", "created_at"]
        read_only_fields = ["id", "created_at"]


class OrderDetailSerializer(serializers.ModelSerializer):
    """Full serializer for detail views."""
    customer = serializers.SerializerMethodField()
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = ["id", "customer", "status", "total", "shipping_address", "notes", "items", "created_at", "updated_at"]
        read_only_fields = ["id", "created_at", "updated_at"]

    def get_customer(self, obj):
        return {"id": str(obj.customer.id), "email": obj.customer.email, "name": obj.customer.username}


class OrderCreateSerializer(serializers.Serializer):
    """Separate write serializer — validates input, no model binding."""
    items = OrderItemSerializer(many=True)
    shipping_address = serializers.CharField()
    notes = serializers.CharField(required=False, allow_blank=True)

    def validate_items(self, items):
        if not items:
            raise serializers.ValidationError("At least one item is required")
        return items
