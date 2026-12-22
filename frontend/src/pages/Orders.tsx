import { Link } from "react-router-dom";

const Orders = () => {
  const orders = [
    {
      id: "CK-1024",
      date: "Dec 16, 2026",
      itemCount: 3,
      total: 39500,
      status: "Preparing",
      items: [
        {
          name: "Chocolate Cake",
          image:
            "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80",
        },
        {
          name: "Glazed Doughnut",
          image:
            "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=300&q=80",
        },
      ],
    },
    {
      id: "CK-1021",
      date: "Dec 12, 2026",
      itemCount: 2,
      total: 41000,
      status: "Delivered",
      items: [
        {
          name: "Red Velvet Cake",
          image:
            "https://images.unsplash.com/photo-1586788224331-947f68671cf0?auto=format&fit=crop&w=300&q=80",
        },
        {
          name: "Vanilla Cupcake",
          image:
            "https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=300&q=80",
        },
      ],
    },
    {
      id: "CK-1018",
      date: "Dec 8, 2026",
      itemCount: 1,
      total: 8500,
      status: "Delivered",
      items: [
        {
          name: "Chocolate Chip Cookies",
          image:
            "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=300&q=80",
        },
      ],
    },
  ];

  return (
    <main className="mx-auto max-w-[1000px] px-4 py-10 md:px-6 md:py-14">
      {/* Header */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-orange">
          Order history
        </p>

        <h1 className="mt-2 text-4xl font-black tracking-tight text-dark-brown md:text-5xl">
          My Orders
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-7 text-brown md:text-lg">
          View your previous orders and track their current status.
        </p>
      </div>

      {/* Orders */}
      <div className="mt-10 space-y-4">
        {orders.map((order) => (
          <article
            key={order.id}
            className="rounded-[1.5rem] border border-border bg-white p-5 sm:p-6"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              {/* Order info */}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-black text-dark-brown">
                    #{order.id}
                  </h2>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      order.status === "Delivered"
                        ? "bg-green-100 text-green-700"
                        : "bg-orange/10 text-orange"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                <p className="mt-2 text-sm text-brown/60">
                  {order.date} · {order.itemCount}{" "}
                  {order.itemCount === 1 ? "item" : "items"}
                </p>

                {/* Product previews */}
                <div className="mt-4 flex items-center gap-2">
                  {order.items.map((item) => (
                    <img
                      key={item.name}
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 md:h-24 md:w-24 rounded-xl object-cover"
                    />
                  ))}

                  {order.itemCount > order.items.length && (
                    <div className="flex h-20 w-20 md:h-24 md:w-24 items-center justify-center rounded-xl bg-light-cream text-xs font-bold text-brown">
                      +{order.itemCount - order.items.length}
                    </div>
                  )}
                </div>
              </div>

              {/* Price + action */}
              <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                <p className="text-lg font-black text-dark-brown">
                  ₦{order.total.toLocaleString()}
                </p>

                <Link
                  to={`/orders/${order.id}`}
                  className="rounded-xl bg-dark-brown px-2 md:px-5 py-2.5 text-sm font-semibold text-cream transition-transform hover:scale-[1.02]"
                >
                  Track Order
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};

export default Orders;