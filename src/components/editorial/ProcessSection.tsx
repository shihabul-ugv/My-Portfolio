"use client";

import { useEffect, useRef, useState } from "react";

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discover",
    description:
      "Every project starts with curiosity. I get to know your business, your users, and the challenges they face. Through conversations, research, and a closer look at the existing experience, I uncover what matters and where design can make a measurable difference.",
    tags: ["User Research", "Business Goals", "Experience Review"],
  },
  {
    num: "02",
    title: "Define",
    description:
      "I turn what I've learned into a clear direction. By organizing information architecture, mapping user journeys, and setting sharp priorities, I give the experience a logical structure that makes sense before moving into visual details.",
    tags: ["Information Architecture", "User Flows", "Design Direction"],
  },
  {
    num: "03",
    title: "Design",
    description:
      "This is where thinking becomes something tangible you can see and explore. I move from wireframes to detailed interfaces and interactive prototypes, shaping layouts, typography, and motion around the way real people use the product.",
    tags: ["Wireframes", "Visual Design", "Interactive Prototypes"],
  },
  {
    num: "04",
    title: "Refine",
    description:
      "Great interfaces live in the craft of every edge case. Through usability testing, developer specs, responsive QA, and tokenized design system polish, I ensure the shipped product delivers lasting clarity.",
    tags: ["Usability Testing", "Design Systems", "Dev Handoff"],
  },
];

// Each step sits at 26deg spacing on the circular dial so rotation aligns it cleanly with 3 o'clock (0deg)
const STEP_ANGLES = [-39, -13, 13, 39];

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => {
      const centerY = window.innerHeight * 0.46;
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

  const scrollToStep = (idx: number) => {
    const target = stepRefs.current[idx];
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  // Rotate dial so STEP_ANGLES[activeIndex] arrives at 0deg (3 o'clock red indicator dot)
  const dialRotation = -STEP_ANGLES[activeIndex];

  return (
    <section
      id="process"
      className="relative bg-[#050505] text-white py-24 sm:py-32 md:py-40 overflow-x-clip scroll-mt-10"
    >
      {/* Breathing Crimson/Coral Right-Edge Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-40 w-[560px] h-[560px] rounded-full animate-breathe-glow"
        style={{
          background:
            "radial-gradient(circle, rgba(37, 99, 235,0.48) 0%, rgba(96, 165, 250,0.22) 40%, rgba(5,5,5,0) 72%)",
          filter: "blur(38px)",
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

        {/* Sticky Left Rotating Orbital Dial + Right Scroll-Paced Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Desktop Left Orbital Numbered Dial (matching atiasilvia.com's 800px edge dial) */}
          <div className="hidden lg:block lg:col-span-4 sticky top-32 h-[480px]">
            <div className="relative w-full h-full flex items-center">
              {/* Large Orbital Ring anchored off left edge */}
              <div
                className="absolute -left-[520px] w-[720px] h-[720px] rounded-full border border-white/15 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `rotate(${dialRotation}deg)` }}
              >
                {/* Decorative Tick Marks along circumference */}
                {[-52, -26, 0, 26, 52].map((deg) => (
                  <div
                    key={deg}
                    className="absolute inset-0 flex items-center justify-end pointer-events-none"
                    style={{ transform: `rotate(${deg}deg)` }}
                  >
                    <span className="w-2.5 h-px bg-white/20 -mr-1.5" />
                  </div>
                ))}

                {/* Interactive Orbital Numbers 01 - 04 */}
                {PROCESS_STEPS.map((step, idx) => {
                  const angle = STEP_ANGLES[idx];
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={step.num}
                      className="absolute inset-0 flex items-center justify-end pointer-events-none"
                      style={{ transform: `rotate(${angle}deg)` }}
                    >
                      <button
                        type="button"
                        onClick={() => scrollToStep(idx)}
                        className="pointer-events-auto translate-x-10 flex items-center gap-2.5 cursor-pointer group"
                        style={{
                          transform: `translateX(44px) rotate(${-(
                            dialRotation + angle
                          )}deg)`,
                        }}
                      >
                        <span
                          className={`font-mono text-2xl font-semibold transition-all duration-300 ${
                            isActive
                              ? "text-white scale-110"
                              : "text-white/25 group-hover:text-white/60"
                          }`}
                        >
                          {step.num}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Stationary 3 o'clock Glowing Crimson Indicator Dot */}
              <div className="relative z-20 ml-[193px] flex items-center gap-3 pointer-events-none">
                <span className="w-3.5 h-3.5 rounded-full bg-[#2563eb] shadow-[0_0_24px_rgba(37, 99, 235,1)] ring-4 ring-[#2563eb]/20" />
              </div>
            </div>
          </div>

          {/* Right Scrollable Steps (generous vertical pacing per step) */}
          <div className="lg:col-span-8 space-y-16 sm:space-y-28 lg:space-y-36 pl-5 lg:pl-0 border-l lg:border-l-0 border-white/10">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={step.num}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  onClick={() => scrollToStep(idx)}
                  className={`relative cursor-pointer transition-all duration-500 ${
                    isActive
                      ? "opacity-100 translate-x-0"
                      : "opacity-30 hover:opacity-75 lg:translate-x-1"
                  }`}
                >
                  {/* Mobile Timeline Dot */}
                  <span
                    className={`lg:hidden absolute -left-[25px] top-3 w-2.5 h-2.5 rounded-full transition-colors ${
                      isActive
                        ? "bg-[#2563eb] shadow-[0_0_12px_#2563eb]"
                        : "bg-white/25"
                    }`}
                  />

                  <h3 className="text-[28px] sm:text-[40px] lg:text-[48px] font-semibold tracking-tight mb-4">
                    <span className="text-white/35 mr-3">{step.num} /</span>
                    <span className="text-white">{step.title}</span>
                  </h3>

                  <p className="text-[16px] sm:text-[18px] leading-[1.68] text-white/75 max-w-2xl mb-6">
                    {step.description}
                  </p>

                  <div className="flex flex-wrap gap-2.5">
                    {step.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-4 py-1.5 rounded-full border text-xs sm:text-[13px] font-medium transition-colors ${
                          isActive
                            ? "bg-[#1a1a1a] border-[#2563eb]/45 text-white"
                            : "bg-[#141414] border-white/12 text-white/70"
                        }`}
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
