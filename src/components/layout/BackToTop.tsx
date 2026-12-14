"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 900));

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={toTop}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="group fixed bottom-5 right-5 z-40 inline-flex size-12 items-center justify-center bg-graphite/90 text-paper shadow-[0_10px_40px_rgb(0_0_0/0.45)] backdrop-blur transition-colors hover:bg-ember hover:text-ink sm:bottom-8 sm:right-8 sm:size-14"
        >
          <svg aria-hidden viewBox="0 0 56 56" className="absolute inset-0 size-full -rotate-90">
            <motion.rect
              x="1"
              y="1"
              width="54"
              height="54"
              fill="none"
              stroke="var(--color-ember)"
              strokeWidth="2"
              pathLength={1}
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUp aria-hidden className="relative size-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
