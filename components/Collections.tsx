import { ArrowRight } from "lucide-react";
import Img from "./Img";
import Reveal from "./Reveal";
const items = [
  {
    t: "Bridal Collection",
    s: "A celebration of forever",
    img: "/products/bestsellers/b10.jpeg",
    w: "md:col-span-3",
    g: "from-[#7A2E1E] to-[#B0642F]",
  },
  {
    t: "Traditional Collection",
    s: "Rooted in Indian artistry",
    img: "/products/bestsellers/b8.jpg",
    w: "md:col-span-2",
    g: "from-[#8A6A45] to-[#B9966A]",
  },
  {
    t: "Modern Classics",
    s: "Everyday elegance",
    img: "col-modern.webp",
    w: "md:col-span-2",
    g: "from-[#B59A7B] to-[#D9C3A5]",
  },
  {
    t: "Occasion Edit",
    s: "For life's special moments",
    img: "/products/bestsellers/b6.jpg",
    w: "md:col-span-2",
    g: "from-[#C9AE8E] to-[#E6D3B8]",
  },
];
export default function Collections() {
  return (
    <section className="bg-gradient-to-b from-ivory to-[#F4E6D2] px-5 pb-14 pt-8 md:px-14">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex items-end justify-between">
          <div>
            <p className="label !text-[10px] !text-brown">
              Explore Our Collections
            </p>
            <h2 className="mt-2 font-serif text-4xl md:text-[40px]">
              Curated for Every Chapter
            </h2>
          </div>
          <a href="#" className="border-b border-espresso pb-0.5 text-xs">
            View All Collections →
          </a>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-9">
          {items.map((c, k) => (
            <Reveal
              key={c.t}
              delay={k * 0.1}
              className={`${k === 0 ? "col-span-2" : ""} ${c.w}`}
            >
              <a
                href="#"
                className={`group relative block h-[160px] overflow-hidden bg-gradient-to-br ${c.g}`}
              >
                <Img
                  src={c.img}
                  alt={c.t}
                  className="transition-transform duration-[1400ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-serif text-xl leading-tight">{c.t}</h3>
                  <p className="mt-1 text-[11px] opacity-90">{c.s}</p>
                </div>
                <span className="absolute bottom-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#E3CFB0] text-brown transition group-hover:bg-white">
                  <ArrowRight size={14} />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
