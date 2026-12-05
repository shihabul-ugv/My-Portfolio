"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const RAYS = ["01", "02", "03", "04", "05", "06", "07", "08"];

export function PurposeSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [isDark, setIsDark] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const rotation = useTransform(scrollYProgress, [0, 1], [0, 52]);

  useEffect(() => {
    const syncTheme = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(rect.height - window.innerHeight, 1);
      const progress = Math.min(Math.max(-rect.top / total, 0), 1);
      setIsDark(progress >= 0.45);
    };

    syncTheme();
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      setIsDark(latest >= 0.45);
    });
    window.addEventListener("scroll", syncTheme, { passive: true });
    return () => {
      unsubscribe();
      window.removeEventListener("scroll", syncTheme);
    };
  }, [scrollYProgress]);

  return (
    <section
      ref={containerRef}
      id="purpose"
      data-header-theme={isDark ? "dark" : "light"}
      className={`relative h-[165vh] transition-colors duration-500 ${
        isDark ? "bg-[#050505] text-white" : "bg-[#e6e6e6] text-[#050505]"
      }`}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center px-6">
        {/* Smooth Scroll-Driven Radial Lines 01 - 08 */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
          style={{ rotate: rotation }}
        >
          <div className="relative w-[min(86vw,780px)] h-[min(86vw,780px)]">
            {RAYS.map((num, idx) => {
              const angle = idx * 45;
              return (
                <div
                  key={num}
                  className="absolute inset-0 flex items-start justify-center"
                  style={{ transform: `rotate(${angle}deg)` }}
                >
                  <div className="flex flex-col items-center h-1/2">
                    <span
                      className={`text-[11px] font-mono mb-2 transition-colors duration-500 ${
                        isDark ? "text-white/30" : "text-black/30"
                      }`}
                    >
                      {num}
                    </span>
                    <span
                      className={`w-px flex-1 transition-colors duration-500 ${
                        isDark ? "bg-white/[0.08]" : "bg-black/[0.08]"
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Masked Swapping Statement */}
        <div className="relative z-10 text-center max-w-3xl">
          <div className="overflow-hidden relative py-2">
            <h2
              className={`text-[36px] sm:text-[56px] lg:text-[72px] font-semibold leading-[1.12] tracking-[-0.025em] transition-all duration-500 ${
                isDark
                  ? "opacity-0 -translate-y-8 absolute inset-x-0 pointer-events-none"
                  : "opacity-100 translate-y-0"
              }`}
            >
              I design with purpose.
            </h2>

            <h2
              className={`text-[36px] sm:text-[56px] lg:text-[72px] font-semibold leading-[1.12] tracking-[-0.025em] transition-all duration-500 ${
                isDark
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8 absolute inset-x-0 pointer-events-none"
              }`}
            >
              And craft interfaces{" "}
              <span className="font-editorial italic text-[#f57468] font-semibold">
                with feeling.
              </span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
