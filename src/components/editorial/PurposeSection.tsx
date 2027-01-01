"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const RAYS = ["01", "02", "03", "04", "05", "06", "07", "08"];

export function PurposeSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [isDark, setIsDark] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // 0deg -> 180deg radial sweep smoothed with spring inertia
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    mass: 0.5,
  });
  const rotation = useTransform(smoothProgress, [0, 1], [0, 180]);

  useEffect(() => {
    const syncTheme = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(rect.height - window.innerHeight, 1);
      const progress = Math.min(Math.max(-rect.top / total, 0), 1);
      setIsDark(progress >= 0.46);
    };

    syncTheme();
    window.addEventListener("scroll", syncTheme, { passive: true });
    return () => window.removeEventListener("scroll", syncTheme);
  }, []);

  return (
    <section
      ref={containerRef}
      id="purpose"
      data-header-theme={isDark ? "dark" : "light"}
      className={`relative h-[195vh] transition-colors duration-300 ease-[cubic-bezier(0.17,0.84,0.44,1)] ${
        isDark ? "bg-[#050505] text-white" : "bg-[#e6e6e6] text-[#050505]"
      }`}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center px-6">
        {/* Radial 01-08 Lines Rotating 0 -> 180 deg across scroll */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
          style={{ rotate: rotation }}
        >
          <div className="relative w-[min(90vw,860px)] h-[min(90vw,860px)]">
            {RAYS.map((num, idx) => {
              const angle = idx * 45 - 2.3;
              return (
                <div
                  key={num}
                  className="absolute inset-0 flex items-start justify-center"
                  style={{ transform: `rotate(${angle}deg)` }}
                >
                  <div className="flex flex-col items-center h-1/2">
                    <span
                      className={`text-[12px] font-mono mb-2.5 transition-colors duration-300 ${
                        isDark ? "text-white/45" : "text-black/35"
                      }`}
                    >
                      {num}
                    </span>
                    <span
                      className={`w-px flex-1 transition-colors duration-300 ${
                        isDark ? "bg-white/[0.14]" : "bg-black/[0.12]"
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Masked Vertical Slide Statement Swap */}
        <div className="relative z-10 text-center w-full max-w-5xl px-4">
          <div className="grid place-items-center overflow-hidden py-3">
            <h2
              className={`col-start-1 row-start-1 w-full text-[34px] sm:text-[52px] lg:text-[70px] font-semibold leading-[1.16] tracking-[-0.025em] py-1 transition-all duration-700 ease-[cubic-bezier(0.17,0.84,0.44,1)] ${
                isDark
                  ? "opacity-0 -translate-y-[110%] pointer-events-none"
                  : "opacity-100 translate-y-0"
              }`}
            >
              I design with
              <br />
              purpose.
            </h2>

            <h2
              className={`col-start-1 row-start-1 w-full text-[34px] sm:text-[52px] lg:text-[70px] font-semibold leading-[1.16] tracking-[-0.025em] py-1 pb-2 transition-all duration-700 ease-[cubic-bezier(0.17,0.84,0.44,1)] ${
                isDark
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-[110%] pointer-events-none"
              }`}
            >
              And craft interfaces
              <br />
              <span className="font-editorial italic text-[#60a5fa] font-semibold">
                with feeling.
              </span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
