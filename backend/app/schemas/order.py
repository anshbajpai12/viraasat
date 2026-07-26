import uuid
from decimal import Decimal
from typing import List
from pydantic import BaseModel


class OrderItemCreate(BaseModel):
    product_id: uuid.UUID
    quantity: int = 1


class OrderCreate(BaseModel):
    items: List[OrderItemCreate]
    shipping_address: str


class RazorpayVerify(BaseModel):
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str
