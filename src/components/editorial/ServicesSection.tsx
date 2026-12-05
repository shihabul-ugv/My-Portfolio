"use client";

import { motion } from "framer-motion";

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

export function ServicesSection() {
  return (
    <section
      id="services"
      data-header-theme="light"
      className="relative bg-[#e6e6e6] text-[#050505] py-24 sm:py-32 md:py-40 scroll-mt-10"
    >
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Right-Aligned Light Section Heading */}
        <motion.div
          initial={{ opacity: 0.9, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
          className="mb-16 sm:mb-24 md:text-right max-w-3xl md:ml-auto"
        >
          <h2 className="text-[36px] sm:text-[54px] lg:text-[72px] font-semibold leading-[1.15] tracking-[-0.02em]">
            <span className="block text-[#050505]">How I can help.</span>
            <span className="block text-black/45">
              Four ways I plug into a product team.
            </span>
          </h2>
        </motion.div>

        {/* Staggered 2x2 White Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="flex flex-col gap-6 sm:gap-8 md:mt-16">
            {[SERVICES[0], SERVICES[2]].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0.9, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-white rounded-2xl p-8 sm:p-10 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-transform duration-300"
              >
                <h3 className="text-[22px] sm:text-[26px] lg:text-[30px] font-medium tracking-[-0.02em] text-[#050505] pb-5 border-b border-black/10">
                  {item.title}
                </h3>
                <p className="mt-5 text-[15px] sm:text-[17px] leading-[1.6] text-black/65">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col gap-6 sm:gap-8">
            {[SERVICES[1], SERVICES[3]].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0.9, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: 0.06 + i * 0.08 }}
                className="bg-white rounded-2xl p-8 sm:p-10 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-transform duration-300"
              >
                <h3 className="text-[22px] sm:text-[26px] lg:text-[30px] font-medium tracking-[-0.02em] text-[#050505] pb-5 border-b border-black/10">
                  {item.title}
                </h3>
                <p className="mt-5 text-[15px] sm:text-[17px] leading-[1.6] text-black/65">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
