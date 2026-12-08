"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Plays /loader.mp4 on every page load, then blur-fades into the page.
export default function Intro({ children }: { children: React.ReactNode }) {
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (done) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);
    const safety = setTimeout(() => setDone(true), 15000); // never trap the visitor
    ref.current?.play().catch(() => setDone(true)); // autoplay blocked / file missing
    return () => clearTimeout(safety);
  }, [done]);

  return (
    <>
      <AnimatePresence>
        {!done && (
          <motion.div
            key="loader"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#F8EEE0]"
            exit={{ opacity: 0, filter: "blur(24px)", scale: 1.04 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <video
              ref={ref}
              src="/loader.mp4"
              muted
              playsInline
              autoPlay
              preload="auto"
              aria-hidden
              onEnded={() => setDone(true)}
              onError={() => setDone(true)}
              className="h-full w-full object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>
      {/* key remounts the page when the loader ends, so hero entrance animations play during the fade-in */}
      <motion.div
        key={done ? "page-on" : "page-off"}
        initial={{ opacity: 0, filter: "blur(18px)" }}
        animate={
          done
            ? { opacity: 1, filter: "blur(0px)" }
            : { opacity: 0, filter: "blur(18px)" }
        }
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
