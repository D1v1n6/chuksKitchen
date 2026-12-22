import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-5 md:px-6 md:py-0">
      <div
        className="relative min-h-[380px] overflow-hidden rounded-[2rem] bg-dark-brown bg-cover bg-center bg-no-repeat md:min-h-[460px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1400&q=85')",
        }}
      >
        {/* Mobile overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark-brown/90 via-dark-brown/70 to-dark-brown/50 md:hidden" />

        {/* Desktop overlay */}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-dark-brown via-dark-brown/85 to-dark-brown/20 md:block" />

        {/* Hero content */}
        <div className="relative z-10 flex max-w-full flex-col justify-center px-6 py-10 sm:px-10 md:px-14 md:py-12 lg:px-16">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            Freshly baked
          </p>

          <h1 className="max-w-xl text-5xl font-black leading-[0.95] tracking-tight text-cream md:text-6xl lg:text-7xl">
            Sweet treats,
            <span className="block text-orange">made for you.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-cream/70 md:text-lg">
            Delicious cakes, doughnuts, cupcakes and pastries, freshly made
            with care for every occasion.
          </p>

          <div className="mt-7 flex gap-3">
            <Link
              to="/menu"
              className="rounded-full bg-orange px-5 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
            >
              Explore Menu
            </Link>

            <Link
              to="/catering"
              className="rounded-full border border-cream/40 px-5 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-cream hover:text-dark-brown"
            >
              Custom Orders
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;