import uuid
from decimal import Decimal
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.order import Order, OrderItem, OrderStatus
from app.models.product import Product
from app.models.user import User
from app.schemas.order import OrderCreate, RazorpayVerify
from app.api.deps import get_current_user
from app.services.razorpay_service import create_razorpay_order, verify_razorpay_payment

router = APIRouter(prefix="/api/orders", tags=["orders"])


@router.post("")
def create_order(payload: OrderCreate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    total = Decimal("0")
    items = []
    for item in payload.items:
        product = db.query(Product).filter(Product.id == item.product_id).first()
        if not product:
            raise HTTPException(status_code=404, detail=f"Product {item.product_id} not found")
        total += product.price * item.quantity
        items.append((product, item.quantity))

    order = Order(buyer_id=user.id, total_amount=total, shipping_address=payload.shipping_address)
    db.add(order)
    db.flush()

    for product, qty in items:
        db.add(OrderItem(order_id=order.id, product_id=product.id, quantity=qty, unit_price=product.price))

    razorpay_order = create_razorpay_order(total, str(order.id))
    order.razorpay_order_id = razorpay_order["id"]
    db.commit()

    return {
        "order_id": str(order.id),
        "razorpay_order_id": razorpay_order["id"],
        "amount": razorpay_order["amount"],
        "currency": razorpay_order["currency"],
    }


@router.post("/{order_id}/verify-payment")
def verify_payment(order_id: uuid.UUID, payload: RazorpayVerify, db: Session = Depends(get_db)):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    ok = verify_razorpay_payment(
        payload.razorpay_order_id, payload.razorpay_payment_id, payload.razorpay_signature
    )
    if not ok:
        raise HTTPException(status_code=400, detail="Payment verification failed")

    order.razorpay_payment_id = payload.razorpay_payment_id
    order.razorpay_signature = payload.razorpay_signature
    order.status = OrderStatus.paid
    db.commit()
    return {"status": "paid", "order_id": str(order.id)}
