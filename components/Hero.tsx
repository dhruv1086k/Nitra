"use client";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { heroSlides } from "@/lib/data";
import SafeImg from "./SafeImg";
import { useRef } from "react";

export default function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((p) => (p + 1) % heroSlides.length), 6500);
    return () => clearInterval(t);
  }, [paused]);

  const s = heroSlides[i];
  return (
    <section
      ref={ref}
      className="relative h-[560px] overflow-hidden bg-gradient-to-br from-[#e9c9a8] via-[#d9a77b] to-[#7a2a2a] md:h-[620px] lg:h-[575px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={i}
          style={{ y }}
          className="absolute inset-0 -top-8 h-[calc(100%+4rem)]"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <SafeImg
            src={s.img}
            alt="NYTRA heirloom collection"
            className="h-full w-full object-cover object-[70%_center]"
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-[#f5dcc4]/80 via-[#f5dcc4]/25 to-transparent" />

      {/* slide index */}
      <div className="font-sans-m absolute left-[50px] top-[190px] hidden flex-col items-start text-[10px] tracking-widest text-[#4a2a14] lg:flex">
        {heroSlides.map((_, n) => (
          <div key={n} className="flex flex-col items-start">
            <button
              onClick={() => setI(n)}
              className="flex h-4 w-6 items-center"
            >
              <span
                className={`transition-all ${n === i ? "font-semibold" : "opacity-60"}`}
              >
                0{n + 1}
              </span>
            </button>
            {n < heroSlides.length - 1 && (
              <span
                aria-hidden="true"
                className="flex h-6 w-6 items-center justify-center"
              >
                <span
                  className={`block h-6 w-[2px] rounded-full transition-colors duration-300 ${
                    (i === 0 && n === 0) || (i > 0 && n === 1)
                      ? "bg-[#4a2a14]"
                      : "bg-transparent"
                  }`}
                />
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="relative mx-auto flex h-full max-w-[1200px] items-center px-6 lg:pl-[70px]">
        <div className="max-w-[620px] -translate-y-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-sans-m mb-5 text-[9.5px] tracking-[0.24em] text-[#5b3b27]">
                THE NYTRA HEIRLOOM COLLECTION
              </p>
              <h1 className="font-heading text-[clamp(2.55rem,5vw,4.5rem)] font-normal leading-[0.96] tracking-[-0.025em] text-[#2f1a0d]">
                <span className="block">{s.pre}</span>
                <em className="mt-1 block text-[#9a5a1e]">{s.em}</em>
              </h1>
              <p className="font-sans-m mt-5 max-w-[410px] text-[13px] leading-[1.75] text-[#4a2e1c]">
                {s.sub}
              </p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex gap-4">
            <a href="#favourites" className="btn-solid group">
              Explore the Collection{" "}
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a href="#favourites" className="btn-ghost">
              Find Your Piece
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
