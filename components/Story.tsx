"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Img from "./Img";
import Reveal from "./Reveal";
export default function Story() {
  return (
    <section className="relative min-h-[420px] overflow-hidden bg-gradient-to-r from-[#F1DDC2] via-[#F6E8D5] to-[#F1DDC2]">
      <Img
        src="story-banner.webp"
        alt="Jewellery box with pearls beside an arched stone niche"
      />
      {/* blossom branch hanging from the top-left corner (flipped so the stem enters at the top) */}
      <motion.img
        src="/images/story-flower-left.webp"
        alt=""
        aria-hidden
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ scaleY: -1 }} // flips around center by default
        className="pointer-events-none absolute -left-4 -top-10 z-10 w-[240px] select-none md:w-[470px]"
      />
      <div className="relative mx-auto flex min-h-[420px] max-w-[1180px] items-center px-5 py-14 md:px-14">
        <Reveal className="max-w-[420px] md:ml-[38%]">
          <p className="label !text-[10px] !text-brown">The NITRA Story</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight md:text-[40px]">
            A Legacy of
            <br />
            <span className="ml-8">Craftsmanship</span>
          </h2>
          <p className="mt-5 text-[13px] leading-6">
            Born from a deep respect for India&apos;s jewellery heritage, NITRA
            blends time-honoured techniques with contemporary design to create
            pieces that feel personal, precious and enduring.
          </p>
          <a
            href="#"
            className="mt-6 inline-flex items-center gap-2 border border-brown px-5 py-2 text-xs text-brown transition hover:bg-brown hover:text-white"
          >
            Our Story <ArrowRight size={12} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
