"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

const SERVICES = [
  {
    title: "UX Research & User Flows",
    description:
      "Uncovering user pain points, organizing complex information architecture, and mapping intuitive end-to-end journeys that eliminate friction.",
  },
  {
    title: "Website & Mobile App Design",
    description:
      "Crafting responsive websites and native iOS/Android products that balance editorial elegance with high-conversion usability.",
  },
  {
    title: "Wireframes & Prototypes",
    description:
      "Turning rough concepts into structured low-fidelity flows and interactive Figma prototypes to test and validate ideas rapidly.",
  },
  {
    title: "Design Systems",
    description:
      "Building scalable component libraries, typography scales, and tokenized guidelines that keep engineering handoff seamless and consistent.",
  },
];

function RevealWord({
  word,
  index,
  total,
  progress,
  isMuted,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isMuted?: boolean;
}) {
  const start = (index / total) * 0.72;
  const end = Math.min(start + 0.25, 1);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  const filter = useTransform(
    progress,
    [start, end],
    ["blur(4px)", "blur(0px)"]
  );

  return (
    <motion.span
      style={{ opacity, filter }}
      className={`inline-block mr-[0.24em] ${
        isMuted ? "text-black/45" : "text-[#050505]"
      }`}
    >
      {word}
    </motion.span>
  );
}

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: headingProgress } = useScroll({
    target: headingRef,
    offset: ["start 92%", "start 42%"],
  });

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const colLeftY = useTransform(sectionProgress, [0, 1], [30, -24]);
  const colRightY = useTransform(sectionProgress, [0, 1], [-18, 22]);

  const line1Words = ["How", "I", "can", "help."];
  const line2Words = [
    "Four",
    "ways",
    "I",
    "plug",
    "into",
    "a",
    "product",
    "team.",
  ];
  const totalWords = line1Words.length + line2Words.length;

  return (
    <section
      ref={sectionRef}
      id="services"
      data-header-theme="light"
      className="relative bg-[#e6e6e6] text-[#050505] py-24 sm:py-32 md:py-40 overflow-hidden scroll-mt-10"
    >
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Scroll-Driven Word-by-Word Blur/Opacity Reveal Heading */}
        <div
          ref={headingRef}
          className="mb-16 sm:mb-24 md:text-right max-w-3xl md:ml-auto"
        >
          <h2 className="text-[36px] sm:text-[54px] lg:text-[72px] font-semibold leading-[1.15] tracking-[-0.02em]">
            <span className="block">
              {line1Words.map((word, idx) => (
                <RevealWord
                  key={word + idx}
                  word={word}
                  index={idx}
                  total={totalWords}
                  progress={headingProgress}
                />
              ))}
            </span>
            <span className="block mt-1">
              {line2Words.map((word, idx) => (
                <RevealWord
                  key={word + idx}
                  word={word}
                  index={line1Words.length + idx}
                  total={totalWords}
                  progress={headingProgress}
                  isMuted
                />
              ))}
            </span>
          </h2>
        </div>

        {/* Staggered 2x2 White Cards with Opposing Column Parallax */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <motion.div
            style={{ y: colLeftY }}
            className="flex flex-col gap-6 sm:gap-8 md:mt-16 will-change-transform"
          >
            {[SERVICES[0], SERVICES[2]].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0.9, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="bg-white rounded-2xl p-8 sm:p-10 shadow-[0_12px_36px_rgba(0,0,0,0.04)] hover:-translate-y-1.5 transition-transform duration-300"
              >
                <h3 className="text-[22px] sm:text-[26px] lg:text-[30px] font-medium tracking-[-0.02em] text-[#050505] pb-5 border-b border-black/10">
                  {item.title}
                </h3>
                <p className="mt-5 text-[15px] sm:text-[17px] leading-[1.6] text-black/65">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            style={{ y: colRightY }}
            className="flex flex-col gap-6 sm:gap-8 will-change-transform"
          >
            {[SERVICES[1], SERVICES[3]].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0.9, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: 0.06 + i * 0.08 }}
                className="bg-white rounded-2xl p-8 sm:p-10 shadow-[0_12px_36px_rgba(0,0,0,0.04)] hover:-translate-y-1.5 transition-transform duration-300"
              >
                <h3 className="text-[22px] sm:text-[26px] lg:text-[30px] font-medium tracking-[-0.02em] text-[#050505] pb-5 border-b border-black/10">
                  {item.title}
                </h3>
                <p className="mt-5 text-[15px] sm:text-[17px] leading-[1.6] text-black/65">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
