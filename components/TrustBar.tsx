"use client";
import Image from "next/image";
import Reveal from "./Reveal";

const items = [
  { img: "/images/trust-quality.webp", t: "Certified Quality", s: "Hallmarked & trusted" },
  { img: "/images/trust-artistry.webp", t: "Indian Artistry", s: "Inspired by tradition" },
  { img: "/images/trust-delivery.webp", t: "Thoughtful Delivery", s: "Carefully packed, with love" },
  { img: "/images/trust-returns.webp", t: "Easy Returns", s: "Within 10 days" },
];

export default function TrustBar() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-10 md:py-12">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-0">
        {items.map(({ img, t, s }, n) => (
          <Reveal key={t} delay={n * 0.1} className={`group flex min-h-[88px] items-center justify-center gap-4 px-3 sm:px-5 lg:px-6 ${n < 3 ? "lg:border-r lg:border-[#e2cdb9]" : ""}`}>
            <Image src={img} alt="" width={76} height={76} className="h-[72px] w-[72px] shrink-0 object-contain transition-transform duration-500 group-hover:-translate-y-1" />
            <div className="min-w-0">
              <p className="font-sans-m text-[12.5px] font-semibold text-[#2f1a0d]">{t}</p>
              <p className="font-sans-m mt-1 text-[10.5px] text-[#8a6c58]">{s}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
