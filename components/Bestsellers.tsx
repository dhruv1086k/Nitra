"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";
import { Heart, Eye, X } from "lucide-react";
import Img from "./Img";

type Product = {
  id: string;
  name: string;
  type: string;
  price: string;
  img: string;
};
// Put your photos in public/images/products/bestsellers/ with these names (b1.jpg … b8.jpg).
// Names and prices are placeholders — edit freely.
const products: Product[] = [
  {
    id: "b1",
    name: "Aarya Temple Necklace",
    type: "Necklace",
    price: "₹ 1,45,000",
    img: "products/bestsellers/b1.jpg",
  },
  {
    id: "b2",
    name: "Noor Pendant Necklace",
    type: "Necklace",
    price: "₹ 98,000",
    img: "products/bestsellers/b2.jpg",
  },
  {
    id: "b3",
    name: "Meera Ruby Choker",
    type: "Choker",
    price: "₹ 2,10,000",
    img: "products/bestsellers/b3.jpg",
  },
  {
    id: "b4",
    name: "Kavya Kundan Choker",
    type: "Choker",
    price: "₹ 1,75,000",
    img: "products/bestsellers/b4.jpg",
  },
  {
    id: "b5",
    name: "Celeste Stone Earrings",
    type: "Earrings",
    price: "₹ 42,000",
    img: "products/bestsellers/b5.jpg",
  },
  {
    id: "b6",
    name: "Ira Drop Earrings",
    type: "Earrings",
    price: "₹ 56,000",
    img: "products/bestsellers/b6.jpg",
  },
  {
    id: "b7",
    name: "Rani Gold Jhumkas",
    type: "Jhumkas",
    price: "₹ 38,000",
    img: "products/bestsellers/b7.jpg",
  },
  {
    id: "b8",
    name: "Tara Pearl Jhumkas",
    type: "Jhumkas",
    price: "₹ 47,000",
    img: "products/bestsellers/b8.jpg",
  },
];
const ease = [0.22, 1, 0.36, 1] as const;

export default function Bestsellers() {
  const [liked, setLiked] = useState<string[]>([]);
  const [view, setView] = useState<Product | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    document.body.style.overflow = view ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [view]);
  const toggle = (id: string) =>
    setLiked((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setView(null);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  return (
    <section className="bg-ivory px-5 py-16 md:px-14 md:py-20">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex items-end justify-between">
          <div>
            <p className="label !text-[10px] !text-brown">Bestsellers</p>
            <h2 className="mt-2 font-serif text-4xl md:text-[44px]">
              Our Most Loved Pieces
            </h2>
          </div>
          <a
            href="#"
            className="hidden border-b border-espresso pb-0.5 text-xs md:block"
          >
            Shop All →
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
          {products.map((p, k) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 1, delay: (k % 4) * 0.1, ease }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-[#EFDDC4] to-[#E2C9A5]">
                <Img
                  src={p.img}
                  alt={p.name}
                  className="transition-transform duration-[1400ms] group-hover:scale-105"
                />
                <button
                  onClick={() => toggle(p.id)}
                  aria-label={
                    liked.includes(p.id)
                      ? "Remove from wishlist"
                      : "Add to wishlist"
                  }
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/85 text-espresso transition hover:bg-white"
                >
                  <Heart
                    size={16}
                    strokeWidth={1.4}
                    className={
                      liked.includes(p.id) ? "fill-gold text-gold" : ""
                    }
                  />
                </button>
                <button
                  onClick={() => setView(p)}
                  className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-ivory/90 py-3 text-[11px] uppercase tracking-[0.2em] text-espresso transition-transform duration-500 group-hover:translate-y-0 max-md:translate-y-0 max-md:py-2.5"
                >
                  <Eye size={14} strokeWidth={1.4} /> Quick View
                </button>
              </div>
              <p className="mt-4 text-[10px] uppercase tracking-[0.22em] text-taupe">
                {p.type}
              </p>
              <h3 className="mt-1 font-serif text-xl leading-tight">
                {p.name}
              </h3>
              <p className="mt-1 text-[13px] text-brown">{p.price}</p>
            </motion.article>
          ))}
        </div>
      </div>

      {/* portal to <body>: the page wrapper has a CSS filter, which would otherwise turn "fixed" into "scrolls with page" */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {view && (
              <motion.div
                className="fixed inset-0 z-[90] flex items-center justify-center bg-espresso/50 p-4 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setView(null)}
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={view.name}
                  onClick={(e) => e.stopPropagation()}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ duration: 0.6, ease }}
                  className="relative grid w-full max-w-[820px] bg-ivory md:grid-cols-2"
                >
                  <button
                    onClick={() => setView(null)}
                    aria-label="Close"
                    className="absolute right-3 top-3 z-10 rounded-full bg-ivory/90 p-2"
                  >
                    <X size={16} />
                  </button>
                  <div className="relative aspect-[4/5] bg-gradient-to-b from-[#EFDDC4] to-[#E2C9A5]">
                    <Img src={view.img} alt={view.name} />
                  </div>
                  <div className="flex flex-col justify-center p-8">
                    <p className="label !text-[10px]">{view.type}</p>
                    <h3 className="mt-2 font-serif text-3xl">{view.name}</h3>
                    <p className="mt-2 text-brown">{view.price}</p>
                    <p className="mt-4 text-[13px] leading-6 text-taupe">
                      Handcrafted in 22k gold with intricate detailing. A
                      heirloom piece made to be worn and passed on.
                    </p>
                    <button className="mt-6 bg-gradient-to-b from-[#8A5A2B] to-[#6B4120] px-7 py-3.5 text-[13px] text-white transition hover:brightness-110">
                      Add to Bag
                    </button>
                    <button
                      onClick={() => toggle(view.id)}
                      className="mt-3 border border-brown/70 px-7 py-3 text-[13px] text-brown transition hover:bg-brown hover:text-white"
                    >
                      {liked.includes(view.id)
                        ? "Saved to Wishlist"
                        : "Add to Wishlist"}
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
