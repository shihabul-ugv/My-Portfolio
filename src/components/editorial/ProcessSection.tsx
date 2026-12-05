"use client";

import { useEffect, useRef, useState } from "react";

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discover",
    description:
      "Every project starts with curiosity. I get to know your business, your users, and the real challenges they face. Through research, audits, and conversations, I uncover where thoughtful design creates measurable impact.",
    tags: ["User Research", "Business Goals", "UX Audit"],
  },
  {
    num: "02",
    title: "Define",
    description:
      "I turn research findings into clear direction. By structuring information architecture, mapping user flows, and setting sharp priorities, the product gains a logical skeleton before moving into pixels.",
    tags: ["Information Architecture", "User Flows", "Product Strategy"],
  },
  {
    num: "03",
    title: "Design",
    description:
      "Thinking becomes tangible. I transition from wireframes into high-fidelity UI systems, typography hierarchies, and interactive Figma prototypes designed around human intuition and brand character.",
    tags: ["Wireframes", "Visual Design", "Interactive Prototypes"],
  },
  {
    num: "04",
    title: "Refine",
    description:
      "Great interfaces are built in the details. Through usability checks, developer specs, responsive QA, and token alignment, I polish every edge case so the shipped product matches the vision.",
    tags: ["Usability Testing", "Design Systems", "Dev Handoff"],
  },
];

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => {
      const centerY = window.innerHeight * 0.48;
      let bestIdx = 0;
      let bestDist = Infinity;
      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const mid = rect.top + rect.height / 2;
        const dist = Math.abs(mid - centerY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      setActiveIndex(bestIdx);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ringRotation = -activeIndex * 28;

  return (
    <section
      id="process"
      className="relative bg-[#050505] text-white py-24 sm:py-32 md:py-40 overflow-x-clip scroll-mt-10"
    >
      {/* Breathing Crimson/Coral Right-Edge Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-40 w-[520px] h-[520px] rounded-full animate-breathe-glow"
        style={{
          background:
            "radial-gradient(circle, rgba(216,42,33,0.48) 0%, rgba(245,116,104,0.22) 40%, rgba(5,5,5,0) 72%)",
          filter: "blur(36px)",
        }}
      />

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Heading */}
        <div className="mb-16 sm:mb-24 max-w-3xl">
          <h2 className="text-[36px] sm:text-[54px] lg:text-[72px] font-semibold leading-[1.15] tracking-[-0.02em]">
            <span className="block text-white">From understanding</span>
            <span className="block text-white/45">to execution.</span>
          </h2>
        </div>

        {/* Sticky Left Dial + Right Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Desktop Left Rotating Dial Stage */}
          <div className="hidden lg:block lg:col-span-4 sticky top-36 h-[420px]">
            <div className="relative w-full h-full flex items-center">
              {/* Outer 800px Circular Ring anchored off left edge */}
              <div
                className="absolute -left-[460px] w-[620px] h-[620px] rounded-full border border-white/15 transition-transform duration-700 ease-out flex items-center justify-end"
                style={{ transform: `rotate(${ringRotation}deg)` }}
              >
                <span className="w-3 h-3 rounded-full bg-white/30 -mr-1.5" />
              </div>

              {/* Stationary 3 o'clock Crimson Indicator Dot */}
              <div className="relative z-10 ml-[154px] flex items-center gap-4">
                <span className="w-3.5 h-3.5 rounded-full bg-[#d82a21] shadow-[0_0_20px_rgba(216,42,33,0.9)]" />
                <span className="font-mono text-sm tracking-widest text-[#f57468]">
                  STEP {PROCESS_STEPS[activeIndex]?.num}
                </span>
              </div>
            </div>
          </div>

          {/* Steps List */}
          <div className="lg:col-span-8 space-y-14 sm:space-y-24 pl-5 lg:pl-0 border-l lg:border-l-0 border-white/10">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={step.num}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  className={`relative transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-35 hover:opacity-75"
                  }`}
                >
                  {/* Mobile Timeline Dot */}
                  <span
                    className={`lg:hidden absolute -left-[25px] top-3 w-2.5 h-2.5 rounded-full transition-colors ${
                      isActive
                        ? "bg-[#d82a21] shadow-[0_0_12px_#d82a21]"
                        : "bg-white/25"
                    }`}
                  />

                  <h3 className="text-[28px] sm:text-[38px] lg:text-[44px] font-semibold tracking-tight mb-4">
                    <span className="text-white/35 mr-3">{step.num} /</span>
                    <span className="text-white">{step.title}</span>
                  </h3>

                  <p className="text-[16px] sm:text-[18px] leading-[1.65] text-white/70 max-w-2xl mb-6">
                    {step.description}
                  </p>

                  <div className="flex flex-wrap gap-2.5">
                    {step.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-1.5 rounded-full bg-[#141414] border border-white/12 text-xs sm:text-[13px] font-medium text-white/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
