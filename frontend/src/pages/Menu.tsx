import { useMemo, useState } from "react";
import { products } from "../data/products";
import { categories, type Category } from "../data/categories";

function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [selectedProduct, setSelectedProduct] = useState<
    (typeof products)[number] | null
  >(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") {
      return products;
    }

    return products.filter(
      (product) => product.category === activeCategory,
    );
  }, [activeCategory]);

  return (
    <section className="mx-auto max-w-[1400px] px-4 py-8 md:px-6 md:py-12">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-orange">
          Freshly baked
        </p>

        <h1 className="mt-2 text-4xl font-black tracking-tight text-dark-brown md:text-5xl">
          Our Menu
        </h1>

        <p className="mt-4 text-base leading-7 text-brown md:text-lg">
          From celebration cakes to freshly baked pastries, find something
          delicious for every occasion.
        </p>
      </div>

      {/* Categories */}
      <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              activeCategory === category
                ? "bg-dark-brown text-cream"
                : "border border-border bg-white text-brown hover:bg-light-cream"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products */}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => {
          const startingPrice = Math.min(
            ...product.variants.map((variant) => variant.price),
          );

          return (
            <article
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="cursor-pointer overflow-hidden rounded-[1.5rem] border border-border bg-white transition-transform hover:-translate-y-1"
            >
              {/* Image */}
              <div className="flex h-40 items-end bg-light-cream p-3 sm:h-56 sm:p-4">
                <span className="rounded-xl bg-white px-3 py-1.5 text-xs font-medium text-dark-brown sm:px-4 sm:py-2 sm:text-sm">
                  Photo
                </span>
              </div>

              {/* Product info */}
              <div className="p-3 sm:p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-orange sm:text-xs">
                  {product.category}
                </p>

                <h2 className="mt-2 text-base font-black leading-tight text-dark-brown sm:text-xl">
                  {product.name}
                </h2>

                <div className="mt-4 flex items-end justify-between gap-3 sm:mt-5">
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
                    onClick={(event) => {
                      event.stopPropagation();
                      setSelectedProduct(product);
                    }}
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

      {/* Empty state */}
      {filteredProducts.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-lg font-semibold text-dark-brown">
            No products found.
          </p>
        </div>
      )}

      {/* Product Details Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="w-full max-w-lg rounded-[1.5rem] bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-orange">
              {selectedProduct.category}
            </p>

            <h2 className="mt-2 text-2xl font-black text-dark-brown">
              {selectedProduct.name}
            </h2>

            <p className="mt-4 leading-7 text-brown">
              {selectedProduct.description}
            </p>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="rounded-full bg-dark-brown px-5 py-3 text-sm font-semibold text-cream"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Menu;