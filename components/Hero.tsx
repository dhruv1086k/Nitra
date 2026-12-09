"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Gem,
  Infinity as Inf,
  Gift,
  ShieldCheck,
} from "lucide-react";
import Img from "./Img";

const badges = [
  { I: ShieldCheck, t: "Hallmark\nCertified" },
  { I: Gem, t: "Exquisite\nCraftsmanship" },
  { I: Inf, t: "Lifetime\nCare" },
  { I: Gift, t: "Artisanal\nDesigns" },
];
const cols = [
  { n: "Necklaces", img: "/products/bestsellers/b9.jpeg" },
  { n: "Earrings", img: "/products/bestsellers/b5.jpg" },
  { n: "Rings", img: "col-rings.jpg" },
  { n: "Bangles", img: "col-bangles.jpg" },
];
const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const scroller = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const calc = () =>
      setPages(Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth - 0.05)));
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  const onScroll = () => {
    const el = scroller.current;
    if (el) setPage(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div className="relative overflow-x-clip">
      <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#F6E8D5,#F8ECDA)] md:-mt-[104px] md:bg-[linear-gradient(110deg,#F7EBDA_0%,#F3E0C8_50%,#EBD0AD_100%)]">
        {/* desktop-only scene background */}
        <div className="hidden md:block">
          <Img src="hero-bg.jpg" alt="" />
        </div>
        <div className="absolute inset-0 hidden bg-gradient-to-r from-[#F8EEE0]/55 via-transparent to-transparent md:block" />

        {/* desktop blossom branch */}
        <motion.div
          className="pointer-events-none absolute left-[33%] top-0 z-10 hidden h-[230px] w-[230px] origin-top md:block"
          animate={{ rotate: [0, 1.5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <Img
            src="hero-branch-top.png"
            alt=""
            className="object-contain object-top"
          />
        </motion.div>

        <div className="relative mx-auto grid max-w-[1280px] md:h-[690px] md:grid-cols-[1fr_1.35fr] md:px-14 md:pt-[112px]">
          {/* model: first on mobile, right column on desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease }}
            className="relative z-20 order-1 aspect-[810/600] w-full md:order-2 md:aspect-auto md:h-full"
          >
            {/* mobile: arch + model + blossoms in one image */}
            <Img
              src="hero-mobile.webp"
              alt="Woman wearing NITRA gold and diamond necklace"
              className="object-cover object-top md:hidden"
            />
            {/* desktop: transparent model */}
            <Img
              src="hero-model.png"
              alt="Woman wearing NITRA gold and diamond necklace"
              className="hidden object-contain object-right-bottom md:block"
            />
            {/* fade the image into the page on mobile */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F6E8D5] to-transparent md:hidden" />
          </motion.div>

          {/* text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease }}
            className="relative z-30 order-2 -mt-6 flex flex-col items-center px-5 pb-6 text-center md:order-1 md:mt-0 md:items-start md:justify-center md:px-0 md:pb-0 md:pl-6 md:text-left"
          >
            <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-brown md:text-[11px] md:tracking-[0.28em]">
              <span className="h-px w-8 bg-gold/70" />
              Fine Jewellery by NITRA
              <span className="h-px w-8 bg-gold/70" />
            </p>

            <h1 className="mt-3 font-serif text-[42px] italic leading-[1.05] text-[#5A3418] md:mt-5 md:text-[76px] md:leading-[0.98]">
              Heritage <br className="hidden md:block" />
              <span className="md:ml-14">Redefined</span>
            </h1>

            <svg
              viewBox="0 0 200 36"
              fill="none"
              className="-mt-1 h-auto w-[190px] translate-x-10 md:ml-28 md:w-[270px] md:translate-x-0"
              aria-hidden
            >
              <defs>
                <mask
                  id="swash-reveal"
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="200"
                  height="36"
                >
                  <path
                    d="M2 14C30 30 90 31 150 21C172 17 186 11 188 2"
                    stroke="#fff"
                    strokeWidth="9"
                    pathLength={1}
                    strokeDasharray="1 1"
                    className="swash-draw"
                  />
                </mask>
              </defs>
              <path
                mask="url(#swash-reveal)"
                fill="#B98A45"
                d="M2 14C30 27 90 28.5 150 19C172 15.5 186 10 188.5 1.5C189.5 11 175 18.5 150 22.5C90 33 30 32 2 14Z"
              />
            </svg>

            <p className="mt-3 max-w-[340px] text-[14px] leading-6 text-espresso/90 md:mt-5 md:max-w-[370px] md:text-[15px] md:leading-7">
              Timeless craftsmanship, modern sensibility and the soul of Indian
              artistry — jewellery for every meaningful moment.
            </p>

            <div className="mt-6 grid w-full max-w-[360px] grid-cols-2 gap-3 md:mt-7 md:flex md:w-auto md:max-w-none md:gap-4">
              <a
                href="#"
                className="flex items-center justify-center gap-2 bg-gradient-to-b from-[#8A5A2B] to-[#6B4120] px-4 py-3 text-[13px] text-white shadow-md transition hover:brightness-110 md:px-7 md:py-3.5"
              >
                Explore Collections <ArrowRight size={14} />
              </a>
              <a
                href="#"
                className="flex items-center justify-center border border-brown/70 bg-white/25 px-4 py-3 text-[13px] text-brown transition hover:bg-brown hover:text-white md:px-7 md:py-3.5"
              >
                New Arrivals
              </a>
            </div>

            {/* badges: plain with dividers on mobile, tag shapes on desktop */}
            <div className="mt-7 grid w-full max-w-[360px] grid-cols-4 divide-x divide-gold/40 md:mt-8 md:max-w-[470px] md:gap-2 md:divide-x-0">
              {badges.map(({ I, t }) => (
                <div
                  key={t}
                  className="flex flex-col items-center px-1 text-center md:aspect-[1/1.05] md:justify-center md:bg-[url('/images/tag-pattern.png')] md:bg-[length:100%_100%] md:bg-no-repeat md:px-2 md:drop-shadow-sm"
                >
                  <I
                    strokeWidth={1.1}
                    className="h-6 w-6 text-gold md:h-[22px] md:w-[22px]"
                  />
                  <p className="mt-1.5 whitespace-pre-line font-serif text-[12px] leading-[1.2] text-espresso/90 md:font-sans md:text-[10px] md:leading-[1.25]">
                    {t}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Explore Our Collections */}
      <section className="relative z-30 bg-[linear-gradient(180deg,#F6E8D5,#F7E8D3)] px-5 pb-8 pt-6 md:-mt-8 md:h-[430px] md:bg-none md:px-14 md:pb-0 md:pt-[84px]">
        {/* desktop ornate panel */}
        <div className="absolute inset-0 -z-10 hidden md:flex" aria-hidden>
          <div
            style={{ aspectRatio: "477/657" }}
            className="h-full flex-none bg-[url('/images/panel-left.png')] bg-[length:100%_100%]"
          />
          <div className="h-full flex-1 bg-[url('/images/panel-mid.png')] bg-[length:100%_100%]" />
          <div
            style={{ aspectRatio: "477/657" }}
            className="h-full flex-none bg-[url('/images/panel-right.png')] bg-[length:100%_100%]"
          />
        </div>

        <div className="mx-auto grid max-w-[1280px] items-center gap-5 md:grid-cols-[0.8fr_2.4fr] md:gap-8">
          {/* mobile heading */}
          <div className="flex items-center justify-center gap-2 md:hidden">
            <span className="h-px w-6 bg-gold/60" />
            <span className="h-1.5 w-1.5 rotate-45 border border-gold" />
            <h2 className="font-serif text-[26px] italic leading-none text-[#5A3418]">
              Explore Our Collections
            </h2>
            <span className="h-1.5 w-1.5 rotate-45 border border-gold" />
            <span className="h-px w-6 bg-gold/60" />
          </div>

          {/* desktop heading */}
          <div className="hidden md:block md:pl-6">
            <h2 className="font-serif text-[44px] italic leading-[1.05] text-[#5A3418]">
              Explore
              <br />
              <span className="ml-8">Our Collections</span>
            </h2>
            <div className="mt-5 flex items-center gap-2 text-gold">
              <span className="h-px w-24 bg-gold/60" />
              <span className="h-1.5 w-1.5 rotate-45 border border-gold" />
              <span className="h-px w-24 bg-gold/60" />
            </div>
          </div>

          <div>
            <div
              ref={scroller}
              onScroll={onScroll}
              className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-4 md:gap-5 md:overflow-visible"
            >
              {cols.map((c, k) => (
                <motion.a
                  key={c.n}
                  href="#"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: k * 0.1, ease }}
                  className="group relative block aspect-[3/4.1] w-[calc(25%-9px)] flex-none snap-start overflow-hidden rounded-2xl border border-white/70 bg-gradient-to-b from-[#EBD3B0] to-[#D9B98E] shadow-[0_4px_14px_rgba(160,110,50,0.18)] md:aspect-[3/3.4] md:w-auto md:rounded-b-none md:rounded-t-[999px] md:border-0 md:shadow-none"
                >
                  <Img
                    src={c.img}
                    alt={c.n}
                    className="transition-transform duration-[1400ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#FBF1E2]/95 to-transparent pb-2 pt-8 text-center font-serif text-[11px] text-espresso md:pb-3 md:pt-10 md:text-lg">
                    {c.n}{" "}
                    <ArrowRight
                      size={10}
                      className="inline transition group-hover:translate-x-1 md:h-[14px] md:w-[14px]"
                    />
                  </div>
                </motion.a>
              ))}
            </div>

            {/* dots (mobile) */}
            {pages > 1 && (
              <div className="mt-5 flex justify-center gap-2 md:hidden">
                {Array.from({ length: pages }).map((_, d) => (
                  <span
                    key={d}
                    className={`h-2 w-2 rounded-full transition ${
                      d === page ? "bg-[#8A5A2B]" : "bg-[#D9C3A3]"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* desktop edge blossoms */}
      <motion.img
        src="/images/hero-branch-top.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute -right-16 top-[680px] z-40 hidden h-[170px] w-auto -scale-x-100 md:block"
        animate={{ rotate: [0, -1.5, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hero-flower-left.webp"
        alt=""
        aria-hidden
        className="pointer-events-none absolute -bottom-6 -left-24 z-40 hidden h-[300px] w-auto opacity-80 blur-[2px] md:block"
      />
    </div>
  );
}
