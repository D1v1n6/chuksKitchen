import { Link, useParams } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

const OrderDetails = () => {
  const { orderId } = useParams();

  const order = {
    id: orderId ?? "CK-1024",
    date: "Dec 16, 2026",
    status: "Preparing",
    total: 39500,
    items: [
      {
        name: "Chocolate Cake",
        variant: "8 inch",
        quantity: 1,
        price: 34000,
        image:
          "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80",
      },
      {
        name: "Glazed Doughnut",
        variant: "Box of 6",
        quantity: 1,
        price: 5500,
        image:
          "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=300&q=80",
      },
    ],
  };

  const trackingSteps = [
    {
      label: "Order placed",
      description: "Your order has been received.",
      completed: true,
    },
    {
      label: "Order confirmed",
      description: "Your order has been confirmed.",
      completed: true,
    },
    {
      label: "Preparing",
      description: "Your treats are currently being prepared.",
      completed: true,
      current: true,
    },
    {
      label: "Ready",
      description: "Your order is ready for delivery or pickup.",
      completed: false,
    },
    {
      label: "Delivered",
      description: "Your order has been delivered.",
      completed: false,
    },
  ];

  return (
    <main className="min-h-screen bg-white pt-16">
      {/* Custom Order Navbar */}
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-border bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[900px] items-center px-4 md:px-6">
          <Link
            to="/orders"
            className="flex h-11 items-center gap-1 rounded-xl px-1 text-sm font-semibold text-dark-brown transition-colors hover:bg-light-cream"
            aria-label="Back to Orders"
          >
            <ChevronLeft size={24} strokeWidth={2.5} />
            <span>Orders</span>
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-[900px] px-4 py-7 md:px-6 md:py-10">
        {/* Header */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-orange">
            Order details
          </p>

          <div className="mt-1.5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-black tracking-tight text-dark-brown md:text-4xl">
                #{order.id}
              </h1>

              <p className="mt-1 text-sm text-brown/60">
                Placed on {order.date}
              </p>
            </div>

            <span className="w-fit rounded-full bg-orange/10 px-3 py-1.5 text-xs font-bold text-orange">
              {order.status}
            </span>
          </div>
        </div>

        {/* Tracking */}
        <section className="mt-7 rounded-[2rem] border border-border bg-white p-5 sm:p-7">
          <h2 className="text-xl font-black text-dark-brown">
            Track your order
          </h2>

          <div className="mt-7">
            {trackingSteps.map((step, index) => (
              <div
                key={step.label}
                className="relative flex gap-4 pb-8 last:pb-0"
              >
                {index < trackingSteps.length - 1 && (
                  <div
                    className={`absolute left-[9px] top-5 h-full w-0.5 ${
                      trackingSteps[index + 1].completed
                        ? "bg-dark-brown"
                        : "bg-border"
                    }`}
                  />
                )}

                <div
                  className={`relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                    step.current
                      ? "border-orange bg-orange"
                      : step.completed
                        ? "border-dark-brown bg-dark-brown"
                        : "border-border bg-white"
                  }`}
                >
                  {step.current ? (
                    <span className="h-2 w-2 rounded-full bg-white" />
                  ) : (
                    step.completed && (
                      <span className="text-[10px] font-black text-white">
                        ✓
                      </span>
                    )
                  )}
                </div>

                <div className="-mt-1">
                  <p
                    className={`font-bold ${
                      step.current
                        ? "text-orange"
                        : step.completed
                          ? "text-dark-brown"
                          : "text-brown/40"
                    }`}
                  >
                    {step.label}
                  </p>

                  <p
                    className={`mt-1 text-sm leading-6 ${
                      step.completed ? "text-brown/70" : "text-brown/40"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Order Items */}
        <section className="mt-4 rounded-[2rem] border border-border bg-white p-5 sm:p-7">
          <h2 className="text-xl font-black text-dark-brown">Order summary</h2>

          <div className="mt-5 divide-y divide-border">
            {order.items.map((item) => (
              <div
                key={`${item.name}-${item.variant}`}
                className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />

                  <div className="min-w-0">
                    <p className="font-semibold text-dark-brown">{item.name}</p>

                    <p className="mt-1 text-sm text-brown/60">
                      {item.variant} · Qty {item.quantity}
                    </p>
                  </div>
                </div>

                <p className="shrink-0 font-bold text-dark-brown">
                  ₦{item.price.toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
            <p className="font-bold text-dark-brown">Total</p>

            <p className="text-xl font-black text-dark-brown">
              ₦{order.total.toLocaleString()}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default OrderDetails;
