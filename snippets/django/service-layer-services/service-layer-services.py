# apps/orders/services.py
from decimal import Decimal
from django.db import transaction
from django.core.exceptions import ValidationError
from apps.orders.models import Order, OrderItem
from apps.orders.selectors import OrderSelector
from apps.integrations.email import send_order_confirmation


class OrderService:
    def create_order(self, customer, data) -> Order:
        with transaction.atomic():
            order = Order.objects.create(
                customer=customer,
                shipping_address=data["shipping_address"],
                notes=data.get("notes", ""),
                total=self._calculate_total(data["items"]),
            )

            for item_data in data["items"]:
                OrderItem.objects.create(
                    order=order,
                    product_name=item_data["product_name"],
                    quantity=item_data["quantity"],
                    unit_price=item_data["unit_price"],
                )

        # Side effect after transaction commits
        transaction.on_commit(lambda: send_order_confirmation.delay(str(order.id)))

        return order

    def cancel_order(self, order, reason: str = "") -> Order:
        if order.status in (Order.Status.SHIPPED, Order.Status.DELIVERED):
            raise ValidationError("Cannot cancel shipped or delivered orders")

        with transaction.atomic():
            order.status = Order.Status.CANCELLED
            order.notes = f"{order.notes}\n[CANCELLED] {reason}".strip()
            order.save()

        transaction.on_commit(lambda: self._handle_cancellation_side_effects(order))
        return order

    def _calculate_total(self, items: list) -> Decimal:
        return sum(Decimal(item["quantity"]) * Decimal(item["unit_price"]) for item in items)

    def _handle_cancellation_side_effects(self, order):
        # Refund, notify, etc.
        pass
