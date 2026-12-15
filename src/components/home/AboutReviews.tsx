const AboutReviews = () => {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-8 md:px-6 md:py-10">
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        {/* About */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brown">
            About Chuks Kitchen
          </p>

          <h2 className="mt-2 max-w-lg text-3xl font-black leading-tight tracking-tight text-dark-brown md:text-4xl">
            Freshly baked, made with care.
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-brown md:text-lg">
            Chuks Kitchen is all about creating delicious cakes, doughnuts,
            cupcakes and pastries that make every occasion a little sweeter.
            From everyday treats to special celebrations, every order is
            thoughtfully prepared with quality ingredients and attention to
            detail.
          </p>
        </div>

        {/* Customer review */}
        <div className="rounded-[2rem] bg-white p-6 md:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-orange">
            Customer love
          </p>

          <blockquote className="mt-5 text-xl font-semibold leading-8 text-dark-brown md:text-2xl">
            “The cake was beautiful, fresh, and tasted even better than it
            looked. Definitely ordering again!”
          </blockquote>

          <div className="mt-7 flex items-end justify-between gap-4">
            <div>
              <p className="font-bold text-dark-brown">Happy Customer</p>
              <p className="mt-1 text-sm text-brown">Verified order</p>
            </div>

            {/* Review navigation */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous review"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-dark-brown transition-colors hover:bg-cream"
              >
                ←
              </button>

              <button
                type="button"
                aria-label="Next review"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-dark-brown transition-colors hover:bg-cream"
              >
                →
              </button>
            </div>
          </div>

          {/* Pagination */}
          <div className="mt-6 flex gap-1.5">
            <span className="h-1.5 w-6 rounded-full bg-dark-brown" />
            <span className="h-1.5 w-1.5 rounded-full bg-border" />
            <span className="h-1.5 w-1.5 rounded-full bg-border" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutReviews;