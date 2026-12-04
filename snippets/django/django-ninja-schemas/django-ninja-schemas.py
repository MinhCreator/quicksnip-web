# api/schemas.py
from ninja import Schema
from typing import List, Optional
from uuid import UUID
from datetime import datetime


class OrderItemSchema(Schema):
    product_name: str
    quantity: int
    unit_price: float


class OrderCreateSchema(Schema):
    items: List[OrderItemSchema]
    shipping_address: str
    notes: Optional[str] = ""


class OrderOutSchema(Schema):
    id: UUID
    status: str
    total: float
    created_at: datetime
    items: List[OrderItemSchema]
