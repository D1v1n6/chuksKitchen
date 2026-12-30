import { products } from "../../data/products";
import CountdownTimer from "./CountdownTimer";

type SpecialOfferCardProps = {
  special: {
    id: string;
    productId: string;
    title: string;
    label: string;
    originalPrice: number;
    discountedPrice: number;
    endsAt: string;
  };
};

function SpecialOfferCard({ special }: SpecialOfferCardProps) {
  const product = products.find(
    (product) => product._id === special.productId,
  );

  if (!product) {
    return null;
  }

  const discountPercentage = Math.round(
    ((special.originalPrice - special.discountedPrice) /
      special.originalPrice) *
      100,
  );

  return (
    <article className="overflow-hidden rounded-[1.5rem] border border-border bg-white">
      {/* Image */}
      <div className="relative flex h-52 items-end bg-light-cream p-4">
        <span className="rounded-full bg-dark-brown px-3 py-1.5 text-xs font-semibold text-cream">
          {special.label}
        </span>

        <span className="absolute right-4 top-4 rounded-full bg-orange px-3 py-1.5 text-xs font-bold text-white">
          {discountPercentage}% OFF
        </span>
      </div>

      {/* Details */}
      <div className="p-5">
        <h3 className="text-xl font-black text-dark-brown">
          {special.title}
        </h3>

        <div className="mt-3 flex items-center gap-3">
          <span className="text-lg font-black text-dark-brown">
            ₦{special.discountedPrice.toLocaleString()}
          </span>

          <span className="text-sm text-brown/50 line-through">
            ₦{special.originalPrice.toLocaleString()}
          </span>
        </div>

        <div className="mt-5 border-t border-border pt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-brown/60">
            Offer ends in
          </p>

          <CountdownTimer endsAt={special.endsAt} />
        </div>
      </div>
    </article>
  );
}

export default SpecialOfferCard;