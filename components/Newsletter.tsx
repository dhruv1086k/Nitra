"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Img from "./Img";
export default function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#7B5230] to-[#B58A5A] text-[#FFF6E8]">
      <Img
        src="backdrop-newsletter.webp"
        alt="Carved wooden jewellery box with a white flower"
        className="object-right max-md:opacity-70"
      />
      <div className="relative mx-auto max-w-[1180px] px-5 py-12 md:px-14">
        <h2 className="font-serif text-3xl md:text-4xl">
          Stay in the NITRA Circle
        </h2>
        <p className="mt-2 text-[13px]">
          Be the first to know about new collections, exclusive offers and
          special stories.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
          className="mt-6 flex max-w-[400px] border border-[#FFF6E8]/80"
        >
          <input
            required
            type="email"
            placeholder={
              done ? "Thank you — welcome to the Circle" : "Enter your email"
            }
            aria-label="Email"
            className="w-full bg-transparent px-4 py-3 text-xs placeholder:text-[#FFF6E8]/90 focus:outline-none"
          />
          <button
            aria-label="Subscribe"
            className="bg-[#C9A06B] px-5 transition hover:bg-gold"
          >
            <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </section>
  );
}
