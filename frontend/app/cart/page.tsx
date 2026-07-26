export default function CartPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl mb-4" style={{ fontFamily: "var(--font-display)" }}>Your cart</h1>
      <p className="opacity-70 text-sm">
        Cart state + Razorpay checkout wiring goes here — call{" "}
        <code style={{ fontFamily: "var(--font-mono)" }}>POST /api/orders</code> to create a
        Razorpay order, then open Razorpay Checkout (UPI/cards) client-side with the returned
        order id, and confirm via{" "}
        <code style={{ fontFamily: "var(--font-mono)" }}>POST /api/orders/:id/verify-payment</code>.
      </p>
    </main>
  );
}
