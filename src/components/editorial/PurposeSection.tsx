"use client";

import { useEffect, useRef, useState } from "react";

const RAYS = ["01", "02", "03", "04", "05", "06", "07", "08"];

export function PurposeSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [isDark, setIsDark] = useState(false);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(rect.height - window.innerHeight, 1);
      const progress = Math.min(Math.max(-rect.top / total, 0), 1);
      setIsDark(progress >= 0.45);
      setRotation(progress * 45);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        {/* Radial Rotating Lines 01 - 08 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center transition-transform duration-150"
          style={{ transform: `rotate(${rotation}deg)` }}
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
        </div>

        {/* Masked Swapping Statement */}
        <div className="relative z-10 text-center max-w-3xl">
          <div className="overflow-hidden">
            <h2
              className={`text-[36px] sm:text-[56px] lg:text-[72px] font-semibold leading-[1.12] tracking-[-0.025em] transition-all duration-500 ${
                isDark
                  ? "opacity-0 -translate-y-6 absolute inset-x-0 pointer-events-none"
                  : "opacity-100 translate-y-0"
              }`}
            >
              I design with purpose.
            </h2>

            <h2
              className={`text-[36px] sm:text-[56px] lg:text-[72px] font-semibold leading-[1.12] tracking-[-0.025em] transition-all duration-500 ${
                isDark
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6 absolute inset-x-0 pointer-events-none"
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
