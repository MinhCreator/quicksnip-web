# apps/core/management/commands/seed_data.py
from django.core.management.base import BaseCommand
from apps.users.models import User
from apps.orders.models import Order, OrderItem


class Command(BaseCommand):
    help = "Seed database with sample data"

    def handle(self, *args, **options):
        self.stdout.write("Seeding data...")

        user, _ = User.objects.get_or_create(
            email="admin@example.com",
            defaults={"username": "admin"},
        )
        user.set_password("admin123")
        user.is_staff = True
        user.save()

        order = Order.objects.create(
            customer=user,
            total=Decimal("149.99"),
            shipping_address="789 Pine St",
        )
        OrderItem.objects.create(
            order=order,
            product_name="Premium Widget",
            quantity=1,
            unit_price=Decimal("149.99"),
        )

        self.stdout.write(self.style.SUCCESS("Data seeded successfully"))
