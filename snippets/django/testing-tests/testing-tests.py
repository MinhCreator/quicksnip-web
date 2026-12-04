# apps/orders/tests.py
import pytest
from decimal import Decimal
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient
from apps.orders.models import Order
from apps.users.models import User


@pytest.fixture
def api_client():
    return APIClient()


@pytest.fixture
def user(db):
    return User.objects.create_user(
        email="test@example.com",
        password="password123",
        username="testuser",
    )


@pytest.fixture
def auth_client(api_client, user):
    api_client.force_authenticate(user=user)
    return api_client


@pytest.fixture
def order(db, user):
    return Order.objects.create(
        customer=user,
        total=Decimal("99.99"),
        shipping_address="123 Main St",
    )


@pytest.mark.django_db
class TestOrderAPI:
    def test_list_orders(self, auth_client, order):
        url = reverse("order-list")
        response = auth_client.get(url)
        assert response.status_code == status.HTTP_200_OK
        assert response.data["count"] == 1

    def test_create_order(self, auth_client):
        url = reverse("order-list")
        data = {
            "items": [
                {"product_name": "Widget", "quantity": 2, "unit_price": "24.99"},
            ],
            "shipping_address": "456 Oak St",
        }
        response = auth_client.post(url, data, format="json")
        assert response.status_code == status.HTTP_201_CREATED
        assert Order.objects.count() == 1

    def test_retrieve_order(self, auth_client, order):
        url = reverse("order-detail", kwargs={"pk": order.pk})
        response = auth_client.get(url)
        assert response.status_code == status.HTTP_200_OK
        assert str(response.data["id"]) == str(order.pk)

    def test_cancel_order(self, auth_client, order):
        url = reverse("order-cancel", kwargs={"pk": order.pk})
        response = auth_client.post(url, {"reason": "Changed mind"}, format="json")
        assert response.status_code == status.HTTP_200_OK
        order.refresh_from_db()
        assert order.status == Order.Status.CANCELLED

    def test_unauthorized_access(self, api_client):
        url = reverse("order-list")
        response = api_client.get(url)
        assert response.status_code == status.HTTP_401_UNAUTHORIZED

    def test_tenant_isolation(self, auth_client, user):
        # Create another user's order
        other_user = User.objects.create_user(
            email="other@example.com", password="password123", username="other"
        )
        Order.objects.create(customer=other_user, total=Decimal("10.00"), shipping_address="Other")

        url = reverse("order-list")
        response = auth_client.get(url)
        # Should only see the current user's orders
        assert response.data["count"] == 0


@pytest.mark.django_db
class TestOrderService:
    def test_create_order_with_items(self, user):
        from apps.orders.services import OrderService
        service = OrderService()

        data = {
            "items": [
                {"product_name": "Widget", "quantity": 2, "unit_price": "24.99"},
            ],
            "shipping_address": "456 Oak St",
        }
        order = service.create_order(customer=user, data=data)
        assert order.items.count() == 1
        assert order.total == Decimal("49.98")
