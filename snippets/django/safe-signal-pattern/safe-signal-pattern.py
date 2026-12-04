# apps/orders/signals.py
from django.db.models.signals import post_save
from django.dispatch import receiver
from django.db import transaction
from .models import Order


@receiver(post_save, sender=Order)
def order_post_save(sender, instance, created, **kwargs):
    """Enqueue side-effects only after the DB transaction commits."""
    if created:
        transaction.on_commit(
            lambda: send_order_confirmation_email.delay(str(instance.id))
        )

    if instance.status == Order.Status.CANCELLED:
        transaction.on_commit(
            lambda: process_refund.delay(str(instance.id))
        )
