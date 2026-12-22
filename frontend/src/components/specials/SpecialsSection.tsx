import { specials } from "../../data/specials";
import SpecialOfferCard from "./SpecialOfferCard";

function SpecialsSection() {
  const activeSpecials = specials.filter(
    (special) => new Date(special.endsAt).getTime() > Date.now(),
  );

  if (activeSpecials.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto max-w-[1400px] px-4 py-12 md:px-6 md:py-16">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-orange">
          Limited time
        </p>

        <h2 className="mt-2 text-3xl font-black tracking-tight text-dark-brown md:text-4xl">
          This Week's Specials
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-6 text-brown md:text-base">
          Enjoy some of our favourite treats at special prices before the
          offers end.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {activeSpecials.map((special) => (
          <SpecialOfferCard key={special.id} special={special} />
        ))}
      </div>
    </section>
  );
}

export default SpecialsSection;