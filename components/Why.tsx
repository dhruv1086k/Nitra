"use client";
import { useState } from "react";
import { Gem, Leaf, Gift, Infinity as Inf, ArrowLeft, ArrowRight, Star } from "lucide-react";
import Img from "./Img";
import Reveal from "./Reveal";
const why = [
  { I: Gem, t:"Certified Purity", s:"Hallmarked & trusted" },
  { I: Leaf, t:"Artisan Craftsmanship", s:"Intricate, hand-finished details" },
  { I: Gift, t:"Thoughtful Packaging", s:"Perfect for gifting" },
  { I: Inf, t:"Lifetime Care", s:"Cleaning, polish & repair support" },
];
const reviews = [
  { q:"The detailing is absolutely stunning. It feels both traditional and modern at the same time. Truly a NITRA piece!", n:"Aditi Sharma" },
  { q:"Beautifully packaged and exquisitely made. My bridal set was beyond what I imagined.", n:"Riya Mehta" },
  { q:"Heirloom quality with a contemporary soul. The after-care service is wonderful.", n:"Kavya Nair" },
];
export default function Why() {
  const [i, setI] = useState(0);
  const r = reviews[i];
  return (
    <section className="bg-ivory">
      <div className="mx-auto max-w-[1180px] px-5 py-10 text-center md:px-14">
        <p className="label !text-[10px] !text-brown">Why Choose NITRA</p>
        <div className="mt-6 grid grid-cols-2 gap-y-8 md:grid-cols-4 md:divide-x md:divide-line">
          {why.map(({ I, t, s }, k) => (
            <Reveal key={t} delay={k * 0.08} className="px-4"><I size={28} strokeWidth={1} className="mx-auto text-gold" />
              <h3 className="mt-3 font-serif text-lg">{t}</h3><p className="mt-1 text-[11px] text-taupe">{s}</p></Reveal>
          ))}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto grid max-w-[1180px] items-center gap-6 px-5 py-8 md:grid-cols-[1fr_2fr_1.3fr_auto] md:px-14">
          <h3 className="font-serif text-3xl leading-tight md:border-r md:border-line">Loved by<br />Our Customers</h3>
          <p className="text-[13px] leading-6"><span className="mr-2 font-serif text-2xl text-gold">“</span>{r.q}<span className="ml-1 font-serif text-2xl text-gold">”</span></p>
          <div className="flex items-center gap-3 md:border-l md:border-line md:pl-6">
            <div className="relative h-11 w-11 overflow-hidden rounded-full warm-bg"><Img src="customer.webp" alt={r.n} /></div>
            <div><p className="text-xs font-medium">{r.n}</p><div className="mt-1 flex text-gold">{[0,1,2,3,4].map((s) => <Star key={s} size={11} fill="currentColor" />)}</div></div>
          </div>
          <div className="flex gap-2">
            <button aria-label="Previous" onClick={() => setI((i + reviews.length - 1) % reviews.length)} className="rounded-full border border-gold p-2 text-gold"><ArrowLeft size={12} /></button>
            <button aria-label="Next" onClick={() => setI((i + 1) % reviews.length)} className="rounded-full border border-gold p-2 text-gold"><ArrowRight size={12} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
