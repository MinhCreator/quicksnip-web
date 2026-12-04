# apps/orders/management/commands/cleanup_expired_orders.py
from django.core.management.base import BaseCommand
from django.utils import timezone
from datetime import timedelta
from apps.orders.models import Order


class Command(BaseCommand):
    help = "Cancel pending orders older than N days"

    def add_arguments(self, parser):
        parser.add_argument("--days", type=int, default=7, help="Age in days")

    def handle(self, *args, **options):
        cutoff = timezone.now() - timedelta(days=options["days"])
        expired = Order.objects.filter(
            status=Order.Status.PENDING,
            created_at__lt=cutoff,
        )
        count = expired.count()
        expired.update(status=Order.Status.CANCELLED)
        self.stdout.write(self.style.SUCCESS(f"Cancelled {count} expired orders"))
