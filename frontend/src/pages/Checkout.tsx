import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

const Checkout = () => {
  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">(
    "delivery",
  );
  const [paymentMethod, setPaymentMethod] = useState<"card" | "transfer">(
    "card",
  );

  const cartItems = [
    {
      id: "1",
      name: "Chocolate Cake",
      variant: "8 inch",
      quantity: 1,
      price: 34000,
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "2",
      name: "Glazed Doughnut",
      variant: "Box of 6",
      quantity: 2,
      price: 5500,
      image:
        "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=400&q=80",
    },
  ];

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const deliveryFee = fulfillment === "delivery" ? 2500 : 0;
  const total = subtotal + deliveryFee;

  return (
    <main className="min-h-screen bg-white pt-16">
      {/* Custom Checkout Navbar */}
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-border bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1100px] items-center px-4 md:px-6">
          <Link
            to="/cart"
            className="flex h-11 items-center gap-1 rounded-xl px-2 text-sm font-semibold text-dark-brown transition-colors hover:bg-light-cream"
            aria-label="Back to Cart"
          >
            <ChevronLeft size={24} strokeWidth={2.5} />
            <span>Cart</span>
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-[1100px] px-4 py-8 md:px-6 md:py-12">
        {/* Header */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-orange">
            Checkout
          </p>

          <h1 className="mt-2 text-4xl font-black tracking-tight text-dark-brown md:text-5xl">
            Complete your order
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-brown md:text-lg">
            Enter your details, choose how you&apos;d like to receive your
            order, and complete your payment.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_360px]">
          {/* Checkout Details */}
          <div className="space-y-6">
            {/* Contact Information */}
            <section className="rounded-[2rem] border border-border bg-white p-5 sm:p-7">
              <div>
                <h2 className="text-xl font-black text-dark-brown">
                  Contact information
                </h2>

                <p className="mt-1 text-sm leading-6 text-brown/70">
                  We&apos;ll use these details to contact you about your order.
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="text-sm font-semibold text-dark-brown"
                  >
                    Full name
                  </label>

                  <input
                    id="fullName"
                    type="text"
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-dark-brown outline-none transition focus:border-orange"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="text-sm font-semibold text-dark-brown"
                  >
                    Phone number
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    placeholder="08012345678"
                    className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-dark-brown outline-none transition focus:border-orange"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-semibold text-dark-brown"
                  >
                    Email address
                  </label>

                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-dark-brown outline-none transition focus:border-orange"
                  />
                </div>
              </div>

              <p className="mt-4 text-xs leading-5 text-brown/60">
                If you&apos;re signed in, your saved account information can be
                filled in automatically.
              </p>
            </section>

            {/* Fulfillment */}
            <section className="rounded-[2rem] border border-border bg-white p-5 sm:p-7">
              <div>
                <h2 className="text-xl font-black text-dark-brown">
                  How would you like to receive your order?
                </h2>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setFulfillment("delivery")}
                  className={`rounded-2xl border p-4 text-left transition ${
                    fulfillment === "delivery"
                      ? "border-dark-brown bg-light-cream"
                      : "border-border hover:border-brown/40"
                  }`}
                >
                  <p className="font-bold text-dark-brown">Delivery</p>
                  <p className="mt-1 text-sm text-brown/70">
                    Have your order delivered to you.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setFulfillment("pickup")}
                  className={`rounded-2xl border p-4 text-left transition ${
                    fulfillment === "pickup"
                      ? "border-dark-brown bg-light-cream"
                      : "border-border hover:border-brown/40"
                  }`}
                >
                  <p className="font-bold text-dark-brown">Pickup</p>
                  <p className="mt-1 text-sm text-brown/70">
                    Pick up your order from us.
                  </p>
                </button>
              </div>

              {fulfillment === "delivery" && (
                <div className="mt-6">
                  <label
                    htmlFor="address"
                    className="text-sm font-semibold text-dark-brown"
                  >
                    Delivery address
                  </label>

                  <textarea
                    id="address"
                    rows={3}
                    placeholder="Enter your full delivery address"
                    className="mt-2 w-full resize-none rounded-xl border border-border bg-white px-4 py-3 text-sm text-dark-brown outline-none transition focus:border-orange"
                  />

                  <p className="mt-2 text-xs leading-5 text-brown/60">
                    Your final delivery fee may vary depending on your
                    location.
                  </p>
                </div>
              )}

              {fulfillment === "pickup" && (
                <div className="mt-6 rounded-xl bg-light-cream p-4">
                  <p className="text-sm font-semibold text-dark-brown">
                    Pickup details
                  </p>

                  <p className="mt-1 text-sm leading-6 text-brown/70">
                    Pickup location and collection details will be provided
                    when your order is confirmed.
                  </p>
                </div>
              )}
            </section>

            {/* Payment */}
            <section className="rounded-[2rem] border border-border bg-white p-5 sm:p-7">
              <div>
                <h2 className="text-xl font-black text-dark-brown">
                  Payment method
                </h2>

                <p className="mt-1 text-sm leading-6 text-brown/70">
                  Choose how you&apos;d like to pay for your order.
                </p>
              </div>

              <div className="mt-5 space-y-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    paymentMethod === "card"
                      ? "border-dark-brown bg-light-cream"
                      : "border-border hover:border-brown/40"
                  }`}
                >
                  <p className="font-bold text-dark-brown">Card</p>
                  <p className="mt-1 text-sm text-brown/70">
                    Pay securely with your debit or credit card.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("transfer")}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    paymentMethod === "transfer"
                      ? "border-dark-brown bg-light-cream"
                      : "border-border hover:border-brown/40"
                  }`}
                >
                  <p className="font-bold text-dark-brown">Bank Transfer</p>
                  <p className="mt-1 text-sm text-brown/70">
                    Receive payment instructions after placing your order.
                  </p>
                </button>
              </div>
            </section>
          </div>

          {/* Order Summary */}
          <aside className="h-fit rounded-[2rem] border border-border bg-white p-5 sm:p-7 lg:sticky lg:top-6">
            <h2 className="text-xl font-black text-dark-brown">
              Order Summary
            </h2>

            {/* Items */}
            <div className="mt-6 divide-y divide-border">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 py-4 first:pt-0 last:pb-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-dark-brown">
                      {item.name}
                    </p>

                    <p className="mt-1 text-xs text-brown/60">
                      {item.variant} · Qty {item.quantity}
                    </p>

                    <p className="mt-1 text-xs font-medium text-brown/70">
                      ₦{item.price.toLocaleString()} each
                    </p>
                  </div>

                  <p className="shrink-0 text-sm font-bold text-dark-brown">
                    ₦{(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>

            {/* Promo */}
            <div className="mt-5 border-t border-border pt-5">
              <label
                htmlFor="promo"
                className="text-sm font-semibold text-dark-brown"
              >
                Promo code
              </label>

              <div className="mt-2 flex gap-2">
                <input
                  id="promo"
                  type="text"
                  placeholder="Enter code"
                  className="min-w-0 flex-1 rounded-xl border border-border px-4 py-3 text-sm text-dark-brown outline-none transition focus:border-orange"
                />

                <button
                  type="button"
                  className="rounded-xl bg-light-cream px-4 text-sm font-bold text-dark-brown transition hover:bg-gold"
                >
                  Apply
                </button>
              </div>
            </div>

            {/* Totals */}
            <div className="mt-5 space-y-4 border-t border-border pt-5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-brown/90">Subtotal</span>

                <span className="font-semibold text-dark-brown">
                  ₦{subtotal.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-brown/90">Delivery</span>

                <span className="font-semibold text-dark-brown">
                  {deliveryFee === 0
                    ? "Free"
                    : `₦${deliveryFee.toLocaleString()}`}
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
              <span className="font-bold text-dark-brown">Total</span>

              <span className="text-2xl font-black tracking-tight text-dark-brown">
                ₦{total.toLocaleString()}
              </span>
            </div>

            <button
              type="button"
              className="mt-6 block w-full rounded-full bg-dark-brown px-6 py-3.5 text-center text-sm font-semibold text-cream transition-transform hover:scale-[1.02]"
            >
              Place Order
            </button>

            <p className="mt-3 text-center text-xs leading-5 text-brown/60">
              By placing your order, you agree to our order and payment terms.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default Checkout;