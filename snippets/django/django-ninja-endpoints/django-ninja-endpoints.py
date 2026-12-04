# api/endpoints.py
from ninja import Router
from django.shortcuts import get_object_or_404
from apps.orders.models import Order
from apps.orders.services import OrderService
from .schemas import OrderCreateSchema, OrderOutSchema

router = Router()


@router.get("/orders", response=list[OrderOutSchema])
def list_orders(request):
    return Order.objects.filter(customer=request.user).select_related("customer")


@router.post("/orders", response=OrderOutSchema, url_attributes={"detail": "Create a new order"})
def create_order(request, data: OrderCreateSchema):
    service = OrderService()
    return service.create_order(customer=request.user, data=data.dict())


@router.get("/orders/{order_id}", response=OrderOutSchema)
def get_order(request, order_id: str):
    return get_object_or_404(Order, id=order_id, customer=request.user)
