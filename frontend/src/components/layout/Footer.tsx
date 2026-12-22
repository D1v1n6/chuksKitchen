import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark-brown px-6 py-10 text-cream md:px-10 md:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <Link to="/" className="text-2xl font-black tracking-tight">
              Chuks<span className="text-orange">Kitchen</span>
            </Link>

            <p className="mt-3 text-sm leading-6 text-cream/65">
              Freshly baked cakes, doughnuts, cupcakes and pastries, made with
              care for everyday treats and special occasions.
            </p>

            <Link
              to="/menu"
              className="mt-5 hidden rounded-full bg-orange px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105 md:inline-block"
            >
              Order Now
            </Link>
          </div>

          {/* Explore — desktop only */}
          <div className="hidden md:block">
            <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-gold">
              Explore
            </h3>

            <div className="mt-4 flex flex-col gap-2.5 text-sm text-cream/70">
              <Link to="/" className="transition-colors hover:text-orange">
                Home
              </Link>

              <Link
                to="/menu"
                className="transition-colors hover:text-orange"
              >
                Menu
              </Link>

              <Link
                to="/catering"
                className="transition-colors hover:text-orange"
              >
                Custom Orders
              </Link>

              <Link
                to="/orders"
                className="transition-colors hover:text-orange"
              >
                Orders
              </Link>

              <Link
                to="/cart"
                className="transition-colors hover:text-orange"
              >
                Cart
              </Link>
            </div>
          </div>

          {/* Contact — desktop only */}
          <div className="hidden md:block">
            <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-gold">
              Get in touch
            </h3>

            <div className="mt-4 flex flex-col gap-2.5 text-sm text-cream/70">
              <a
                href="tel:+2340000000000"
                className="transition-colors hover:text-orange"
              >
                +234 000 000 0000
              </a>

              <a
                href="mailto:hello@chukskitchen.com"
                className="transition-colors hover:text-orange"
              >
                hello@chukskitchen.com
              </a>

              <Link
                to="/catering"
                className="transition-colors hover:text-orange"
              >
                Request a Custom Order →
              </Link>
            </div>
          </div>
        </div>

        <div className="my-7 h-px bg-cream/10" />

        <div className="flex flex-col gap-3 text-sm text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Chuks Kitchen. All rights reserved.
          </p>

          <div className="flex gap-5">
            <a href="#" className="transition-colors hover:text-orange">
              Instagram
            </a>

            <a href="#" className="transition-colors hover:text-orange">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;