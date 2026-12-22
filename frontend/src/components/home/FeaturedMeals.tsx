import { Link } from "react-router-dom";
import { products } from "../../data/products";

const FeaturedMeals = () => {
  const featuredProducts = products.filter(
    (product) => product.featured && product.available,
  );

  return (
    <section className="mx-auto max-w-[1400px] px-4 py-5 md:px-6 md:py-7">
      {/* Section heading */}
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-orange">
            Customer favourites
          </p>

          <h2 className="mt-2 text-3xl font-black tracking-tight text-dark-brown md:text-4xl">
            Featured treats
          </h2>
        </div>

        <Link
          to="/menu"
          className="hidden text-sm font-semibold text-brown transition-colors hover:text-orange sm:block"
        >
          View full menu →
        </Link>
      </div>

      {/* Products */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {featuredProducts.map((product) => {
          const startingPrice = Math.min(
            ...product.variants.map((variant) => variant.price),
          );

          return (
            <article
              key={product.id}
              className="overflow-hidden rounded-[1.5rem] border border-border bg-white"
            >
              {/* Image */}
              <div className="flex h-40 items-end bg-light-cream p-3 sm:h-56 sm:p-4">
                <span className="rounded-xl bg-white px-3 py-1.5 text-xs font-medium text-dark-brown sm:px-4 sm:py-2 sm:text-sm">
                  Photo
                </span>
              </div>

              {/* Product information */}
              <div className="p-3 sm:p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-orange sm:text-xs">
                  {product.category}
                </p>

                <h3 className="mt-2 text-base font-black leading-tight text-dark-brown sm:text-xl">
                  {product.name}
                </h3>

                <div className="mt-4 flex items-center justify-between gap-2 sm:mt-5">
                  <div>
                    <p className="text-[10px] text-brown/60 sm:text-xs">
                      From
                    </p>

                    <p className="text-sm font-black text-dark-brown sm:text-lg">
                      ₦{startingPrice.toLocaleString()}
                    </p>
                  </div>

                  <button
                    type="button"
                    className="rounded-full bg-dark-brown px-3 py-2.5 text-xs font-semibold text-cream transition-transform hover:scale-[1.02] sm:px-4 sm:text-sm"
                  >
                    Choose
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Mobile menu link */}
      <Link
        to="/menu"
        className="mt-6 block text-center text-sm font-semibold text-brown transition-colors hover:text-orange sm:hidden"
      >
        View full menu →
      </Link>
    </section>
  );
};

export default FeaturedMeals;