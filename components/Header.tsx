"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  ChevronDown,
  ChevronRight,
  Phone,
  Menu,
  X,
  Truck,
  Gift,
  BadgeCheck,
} from "lucide-react";
import Logo from "./Logo";

const left = ["New In", "Jewellery", "Collections"];
const right = ["Gifts", "Our Story"];
const cartCount = 0; // replace with your cart state

const notices = [
  { I: Truck, t: "Complimentary Shipping Across India" },
  { I: Gift, t: "Lifetime Care & Polish" },
  { I: BadgeCheck, t: "Certified Hallmark Jewellery" },
];

const Link = ({ l }: { l: string }) => (
  <a href="#" className="group relative flex items-center gap-1 py-1">
    {l}
    {(l === "Jewellery" || l === "Collections") && <ChevronDown size={12} />}
    <span className="absolute bottom-0 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
  </a>
);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [n, setN] = useState(0);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);

  // auto-rotate mobile announcements
  useEffect(() => {
    const t = setInterval(() => {
      setN((x) => (x + 1) % notices.length);
    }, 3000);
    return () => clearInterval(t);
  }, []);

  // lock page scroll while the drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const { I: NoticeIcon, t: noticeText } = notices[n];

  return (
    <header className="sticky top-0 z-50">
      {/* mobile announcement bar (auto-changing, no arrows) */}
      <div
        className={`overflow-hidden bg-[#F3E3CB] text-espresso transition-all duration-500 md:hidden ${
          scrolled ? "max-h-0" : "max-h-10"
        }`}
      >
        <div className="relative h-10 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={n}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 flex items-center justify-center gap-2 font-serif text-[13px]"
            >
              <NoticeIcon size={15} strokeWidth={1.3} />
              {noticeText}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* desktop announcement bar */}
      <div className="hidden items-center justify-between border-b border-white/50 bg-white/25 px-10 py-2.5 text-[11.5px] text-espresso backdrop-blur-sm md:flex">
        <div className="flex items-center gap-8">
          <span className="flex items-center gap-2">
            <Truck size={15} strokeWidth={1.3} />
            Complimentary Shipping Across India
          </span>
          <span className="flex items-center gap-2 border-l border-taupe/40 pl-8">
            <Gift size={15} strokeWidth={1.3} />
            Lifetime Care &amp; Polish
          </span>
        </div>
        <div className="flex items-center gap-12">
          <span className="flex items-center gap-2">
            <BadgeCheck size={15} strokeWidth={1.3} />
            Certified Hallmark Jewellery
          </span>
          <span className="flex items-center gap-2">
            <Phone size={14} strokeWidth={1.3} />
            Need Help?
          </span>
        </div>
      </div>

      {/* main bar */}
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "bg-ivory/95 shadow-[0_1px_0_#E3D3BD] backdrop-blur"
            : "bg-[#F8EEE0]/90 backdrop-blur-sm md:bg-white/20 md:backdrop-blur-[2px]"
        }`}
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-[1fr_auto_1fr] items-center px-4 py-2 md:px-14 md:py-3">
          <nav className="hidden items-center gap-12 text-[14px] md:flex">
            {left.map((l) => (
              <Link key={l} l={l} />
            ))}
          </nav>

          <button
            className="justify-self-start p-1 md:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} strokeWidth={1.3} />
          </button>

          <Logo size={40} />

          <div className="flex items-center justify-end gap-10">
            <nav className="hidden items-center gap-12 text-[14px] md:flex">
              {right.map((l) => (
                <Link key={l} l={l} />
              ))}
            </nav>
            <div className="flex items-center gap-4 md:gap-6 md:border-l md:border-line md:pl-8">
              <Search
                size={20}
                strokeWidth={1.3}
                className="md:h-[18px] md:w-[18px]"
              />
              <User size={18} strokeWidth={1.4} className="hidden md:block" />
              <Heart
                size={20}
                strokeWidth={1.3}
                className="md:h-[18px] md:w-[18px]"
              />
              <span className="relative">
                <ShoppingBag
                  size={20}
                  strokeWidth={1.3}
                  className="md:h-[18px] md:w-[18px]"
                />
                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#6B4120] text-[9px] font-medium text-white">
                  {cartCount}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* mobile drawer (outside the blurred bar so `fixed` works properly) */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] bg-[#3B2312]/40 backdrop-blur-[2px] md:hidden"
            />
            <motion.aside
              key="drawer"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 z-[70] flex w-[84%] max-w-[340px] flex-col bg-[linear-gradient(180deg,#FBF1E2,#F3E0C8)] shadow-2xl md:hidden"
            >
              <div className="flex items-center justify-between border-b border-gold/30 px-5 py-4">
                <Logo size={34} />
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="p-1"
                >
                  <X size={22} strokeWidth={1.3} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-5 py-4">
                {[...left, ...right].map((l, k) => (
                  <motion.a
                    key={l}
                    href="#"
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + k * 0.06, duration: 0.5 }}
                    className="flex items-center justify-between border-b border-gold/20 py-4 font-serif text-[22px] text-[#5A3418]"
                  >
                    {l}
                    <ChevronRight
                      size={18}
                      strokeWidth={1.2}
                      className="text-gold"
                    />
                  </motion.a>
                ))}
              </nav>

              <div className="border-t border-gold/30 px-5 py-5">
                <div className="flex gap-6 text-[13px] text-espresso">
                  <a href="#" className="flex items-center gap-2">
                    <User size={16} strokeWidth={1.3} /> Account
                  </a>
                  <a href="#" className="flex items-center gap-2">
                    <Heart size={16} strokeWidth={1.3} /> Wishlist
                  </a>
                </div>
                <a
                  href="#"
                  className="mt-4 flex items-center gap-2 text-[13px] text-brown"
                >
                  <Phone size={15} strokeWidth={1.3} /> Need Help? Talk to us
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
