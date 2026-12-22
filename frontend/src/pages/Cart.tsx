import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";

const Cart = () => {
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

  const deliveryFee = 2500;
  const total = subtotal + deliveryFee;

  return (
    <main className="mx-auto max-w-[1100px] px-4 py-10 md:px-6 md:py-14">
      {/* Header */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-orange">
          Your order
        </p>

        <h1 className="mt-2 text-4xl font-black tracking-tight text-dark-brown md:text-5xl">
          Your Cart
        </h1>

        <p className="mt-4 text-base leading-7 text-brown md:text-lg">
          Review your items before checking out.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* Cart Items */}
        <section className="rounded-[2rem] border border-border bg-white p-5 sm:p-7">
          <h2 className="text-xl font-black text-dark-brown">
            Cart Items
          </h2>

          <div className="mt-5 divide-y divide-border">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 py-5 first:pt-0 last:pb-0"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-20 w-20 shrink-0 rounded-2xl object-cover sm:h-24 sm:w-24"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-dark-brown">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-sm text-brown/70">
                        {item.variant}
                      </p>

                      <p className="mt-1 text-xs font-medium text-brown/60">
                        ₦{item.price.toLocaleString()} each
                      </p>
                    </div>

                    <button
                      type="button"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-brown/70 transition-colors hover:bg-red-50 hover:text-red-500"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-4">
                    {/* Quantity */}
                    <div className="flex items-center rounded-full border border-border">
                      <button
                        type="button"
                        className="flex h-9 w-9 items-center justify-center text-dark-brown transition-colors hover:bg-light-cream"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={15} />
                      </button>

                      <span className="w-8 text-center text-sm font-bold text-dark-brown">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        className="flex h-9 w-9 items-center justify-center text-dark-brown transition-colors hover:bg-light-cream"
                        aria-label="Increase quantity"
                      >
                        <Plus size={15} />
                      </button>
                    </div>

                    <p className="font-black text-dark-brown">
                      ₦{(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Order Summary */}
        <aside className="h-fit rounded-[2rem] border border-border bg-white p-5 sm:p-7 lg:sticky lg:top-6">
          <h2 className="text-xl font-black text-dark-brown">
            Order Summary
          </h2>

          <div className="mt-6 space-y-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-brown/90">Subtotal</span>
              <span className="font-semibold text-dark-brown">
                ₦{subtotal.toLocaleString()}
              </span>
            </div>

            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-brown/90">Delivery</span>
                <p className="mt-1 text-xs leading-5 text-brown/60">
                  Final fee may change based on your delivery address.
                </p>
              </div>

              <span className="shrink-0 font-semibold text-dark-brown">
                ₦{deliveryFee.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
            <span className="font-bold text-dark-brown">Total</span>

            <span className="text-2xl font-black tracking-tight text-dark-brown">
              ₦{total.toLocaleString()}
            </span>
          </div>

          <Link
            to="/checkout"
            className="mt-6 block rounded-full bg-dark-brown px-6 py-3.5 text-center text-sm font-semibold text-cream transition-transform hover:scale-[1.02]"
          >
            Proceed to Checkout
          </Link>

          <p className="mt-3 text-center text-xs text-brown/60">
            Payment options will be available at checkout.
          </p>

          <Link
            to="/menu"
            className="mt-3 block text-center text-sm font-semibold text-orange hover:underline"
          >
            Continue Shopping
          </Link>
        </aside>
      </div>
    </main>
  );
};

export default Cart;