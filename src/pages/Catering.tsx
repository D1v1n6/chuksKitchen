import { useState } from "react";
import { Link } from "react-router-dom";

const Catering = () => {
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);

  return (
    <main>
      {/* Page intro */}
      <section className="mx-auto max-w-[1400px] px-4 py-10 md:px-6 md:py-14">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-orange">
            Catering & Events
          </p>

          <h1 className="mt-2 text-4xl font-black leading-tight tracking-tight text-dark-brown md:text-5xl">
            Sweet treats for every occasion.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-brown md:text-lg">
            Planning a birthday, wedding, office event or celebration? We
            prepare fresh cakes, pastries and treat boxes to make your event
            extra special.
          </p>
        </div>
      </section>

      {/* What we offer */}
      <section className="mx-auto max-w-[1400px] px-4 py-8 md:px-6 md:py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Celebration Cakes",
              description:
                "Beautiful cakes for birthdays, anniversaries and special milestones.",
              image:
                "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=85",
            },
            {
              title: "Pastry Boxes",
              description:
                "Assorted doughnuts, cupcakes, meat pies and other treats for your guests.",
              image:
                "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=700&q=85",
            },
            {
              title: "Dessert Tables",
              description:
                "A selection of sweet treats arranged for parties and special events.",
              image:
                "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=700&q=85",
            },
            {
              title: "Bulk Orders",
              description:
                "Larger quantities prepared for offices, gatherings and celebrations.",
              image:
                "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=85",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-[1.5rem] border border-border bg-white transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="h-48 overflow-hidden bg-light-cream">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-black text-dark-brown">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-brown/70">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Event types */}
      <section className="mx-auto max-w-[1400px] px-4 py-8 md:px-6 md:py-12">
        <div className="rounded-[2rem] bg-light-cream px-6 py-10 sm:px-10 md:px-14 md:py-12">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-orange">
            Perfect for
          </p>

          <h2 className="mt-2 text-3xl font-black tracking-tight text-dark-brown md:text-4xl">
            Whatever you&apos;re celebrating.
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-brown/70 md:text-base">
            Select the type of event you&apos;re planning to help us understand
            what you need.
          </p>

          <div className="mt-7 flex gap-3 overflow-x-auto overscroll-x-contain pb-2 md:grid md:grid-cols-4 md:overflow-visible md:pb-0">
            {["Birthdays", "Weddings", "Corporate Events", "Parties"].map(
              (event) => {
                const isSelected = selectedEvent === event;

                return (
                  <button
                    key={event}
                    type="button"
                    onClick={() => setSelectedEvent(event)}
                    aria-pressed={isSelected}
                    className={`shrink-0 rounded-2xl border px-5 py-5 text-sm font-bold transition-all md:w-full ${
                      isSelected
                        ? "border-dark-brown bg-dark-brown text-cream"
                        : "border-transparent bg-white text-dark-brown hover:-translate-y-0.5 hover:border-border"
                    }`}
                  >
                    {event}
                    {isSelected && <span className="ml-2">✓</span>}
                  </button>
                );
              },
            )}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-[1400px] px-4 py-8 md:px-6 md:py-12">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-orange">
            Simple process
          </p>

          <h2 className="mt-2 text-3xl font-black tracking-tight text-dark-brown md:text-4xl">
            How it works
          </h2>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              number: "01",
              title: "Tell us what you need",
              description:
                "Share your event date, number of guests and the treats you have in mind.",
            },
            {
              number: "02",
              title: "Get your quote",
              description:
                "We'll review your request and provide pricing based on your order.",
            },
            {
              number: "03",
              title: "Enjoy your treats",
              description:
                "Once everything is confirmed, we'll prepare your order fresh for your event.",
            },
          ].map((step) => (
            <article
              key={step.number}
              className="rounded-[1.5rem] border border-border bg-white p-6"
            >
              <p className="text-sm font-black text-orange">{step.number}</p>

              <h3 className="mt-4 text-xl font-black text-dark-brown">
                {step.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-brown/70">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Request CTA */}
      <section
        id="request"
        className="mx-auto max-w-[1400px] px-4 py-8 md:px-6 md:py-12"
      >
        <div className="rounded-[2rem] bg-gold px-6 py-10 text-center sm:px-10 md:px-14 md:py-14">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-dark-brown">
            Ready to plan?
          </p>

          <h2 className="mt-2 text-3xl font-black tracking-tight text-dark-brown md:text-4xl">
            Let&apos;s make your event sweeter.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-dark-brown/70">
            Tell us what you&apos;re planning and we&apos;ll help you put
            together the right treats for your event.
          </p>

          <Link
            to="/cart"
            className="mt-7 inline-block rounded-full bg-dark-brown px-6 py-3.5 text-sm font-semibold text-cream transition-transform hover:scale-[1.02]"
          >
            Start Your Order
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Catering;
