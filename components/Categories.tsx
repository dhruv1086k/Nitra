import Img from "./Img";
import Reveal from "./Reveal";
const cats = [
  "Earrings",
  "Necklaces",
  "Rings",
  "Bangles",
  "Bracelets",
  "Anklets",
];
export default function Categories() {
  return (
    <section className="bg-ivory px-5 py-8 md:px-14">
      <div className="mx-auto grid max-w-[1100px] grid-cols-3 gap-x-4 gap-y-8 md:grid-cols-6 md:gap-6">
        {cats.map((c, k) => (
          <Reveal key={c} delay={k * 0.08}>
            <a href="#" className="group block text-center">
              <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-t-[999px] bg-champagne">
                <Img
                  src={`cat-${c.toLowerCase()}.webp`}
                  alt={c}
                  className="object-contain p-3 transition-transform duration-[1200ms] group-hover:scale-110"
                />
              </div>
              <span className="relative mt-3 inline-block font-serif text-lg">
                {c}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
