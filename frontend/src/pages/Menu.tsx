import { useEffect, useMemo, useState } from "react";
import type { Product } from "../types/product";
import { categories, type Category } from "../data/categories";

function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedVariant, setSelectedVariant] = useState<
    Product["variants"][number] | null
  >(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/products");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data: Product[] = await response.json();

        setProducts(data);
      } catch (error) {
        console.error("Error fetching catering products:", error);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") {
      return products;
    }

    return products.filter((product) => product.category === activeCategory);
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
              key={product._id}
              onClick={() => setSelectedProduct(product)}
              className="cursor-pointer overflow-hidden rounded-[1.5rem] border border-border bg-white transition-transform hover:-translate-y-1"
            >
              {/* Image */}
              <div className="h-30 overflow-hidden bg-light-cream sm:h-56">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-brown/50">
                    Image coming soon
                  </div>
                )}
              </div>

              {/* Product info */}
              <div className="p-2 sm:p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-orange sm:text-xs">
                  {product.category}
                </p>

                <h2 className="mt-2 text-base font-black leading-tight text-dark-brown sm:text-xl">
                  {product.name}
                </h2>

                <div className="mt-4 flex items-end justify-between gap-3 sm:mt-5">
                  <div>
                    <p className="text-[10px] text-brown/60 sm:text-xs">From</p>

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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-[1.5rem] bg-cover bg-center shadow-xl"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1578985545062-69928b1d9587)",
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="absolute inset-0 bg-black/45" />

            <div className="relative p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white">
                {selectedProduct.category}
              </p>

              <h2 className="mt-2 text-3xl font-black text-white">
                {selectedProduct.name}
              </h2>

              <p className="mt-3 leading-7 text-white/90">
                {selectedProduct.description}
              </p>

              {/* Variant selection */}
              <div className="mt-4">
                <p className="text-sm font-semibold text-white">
                  Choose an option
                </p>

                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedProduct.variants.map((variant) => (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                        selectedVariant?.id === variant.id
                          ? "border-white bg-white text-dark-brown"
                          : "border-white/30 bg-white/10 text-white backdrop-blur-sm"
                      }`}
                    >
                      {variant.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price + quantity */}
              {selectedVariant && (
                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-white/70">Price</p>
                    <p className="text-2xl font-black text-white">
                      ₦{(selectedVariant.price * quantity).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center rounded-full bg-white/15 backdrop-blur-sm">
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((current) => Math.max(1, current - 1))
                      }
                      className="px-4 py-2 text-lg font-semibold text-white"
                    >
                      −
                    </button>

                    <span className="min-w-8 text-center text-sm font-semibold text-white">
                      {quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => setQuantity((current) => current + 1)}
                      className="px-4 py-2 text-lg font-semibold text-white"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              {/* Add to cart */}
              <button
                type="button"
                disabled={!selectedVariant}
                className="mt-6 w-full rounded-full bg-white px-5 py-3.5 text-sm font-bold text-dark-brown shadow-lg transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Add to Cart
              </button>

              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="absolute right-4 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/10 text-xl text-red-500 backdrop-blur-sm transition-colors hover:bg-black/40 hover:text-white"
                aria-label="Close"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Menu;
