# apps/orders/selectors.py
from django.db.models import Prefetch, Sum, Count, Q
from django.utils import timezone
from datetime import timedelta
from .models import Order, OrderItem


class OrderSelector:
    def get_orders_for_user(self, user, status=None):
        queryset = Order.objects.filter(customer=user).select_related("customer")
        if status:
            queryset = queryset.filter(status=status)
        return queryset.prefetch_related(
            Prefetch("items", queryset=OrderItem.objects.select_related("order"))
        )

    def get_pending_orders(self, since_hours: int = 24):
        cutoff = timezone.now() - timedelta(hours=since_hours)
        return (
            Order.objects
            .filter(status=Order.Status.PENDING, created_at__gte=cutoff)
            .select_related("customer")
        )

    def get_order_stats(self, user):
        return Order.objects.filter(customer=user).aggregate(
            total_orders=Count("id"),
            total_spent=Sum("total"),
            pending_count=Count("id", filter=Q(status=Order.Status.PENDING)),
            delivered_count=Count("id", filter=Q(status=Order.Status.DELIVERED)),
        )
