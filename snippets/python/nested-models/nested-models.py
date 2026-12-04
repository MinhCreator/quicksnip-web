from pydantic import BaseModel
from typing import List


class OrderItem(BaseModel):
    product_name: str
    quantity: int = Field(ge=1)
    unit_price: float = Field(gt=0)


class OrderCreate(BaseModel):
    customer_id: str
    items: List[OrderItem] = Field(min_length=1)
    shipping_address: str
    notes: str | None = None
