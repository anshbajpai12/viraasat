from decimal import Decimal
import razorpay

from app.core.config import settings

_client = None


def get_client():
    global _client
    if _client is None:
        _client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))
    return _client


def create_razorpay_order(amount_rupees: Decimal, receipt: str) -> dict:
    """Amount must be sent to Razorpay in paise (smallest unit)."""
    client = get_client()
    amount_paise = int(amount_rupees * 100)
    return client.order.create({
        "amount": amount_paise,
        "currency": "INR",
        "receipt": receipt,
        "payment_capture": 1,
        "method": "upi",  # UPI-first checkout; card/netbanking still available client-side
    })


def verify_razorpay_payment(order_id: str, payment_id: str, signature: str) -> bool:
    client = get_client()
    try:
        client.utility.verify_payment_signature({
            "razorpay_order_id": order_id,
            "razorpay_payment_id": payment_id,
            "razorpay_signature": signature,
        })
        return True
    except razorpay.errors.SignatureVerificationError:
        return False
