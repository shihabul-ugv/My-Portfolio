"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const MONITOR_PROJECTS = [
  {
    name: "ATELIER",
    subtitle: "Premium E-commerce Website — 12-Category Digital Flagship",
    image: "/uploads/atelier-desktop.png",
    coverFallback: "/uploads/atelier-cover.png",
    slug: "atelier-premium-ecommerce",
  },
  {
    name: "SOLÉA®",
    subtitle: "Luxury Hotel Booking Website — Editorial Hospitality System",
    image: "/uploads/solea-module-2.png",
    coverFallback: "/uploads/solea-cover.png",
    slug: "solea-hotel-booking-website",
  },
  {
    name: "DEALR",
    subtitle: "2-for-1 City Deals App — Location-Aware Discovery & Voucher Flow",
    image: "/uploads/dealr-module-6.png",
    coverFallback: "/uploads/dealr-cover.png",
    slug: "dealr-deals-app",
  },
  {
    name: "HeyKind",
    subtitle: "Digital Gifting Ecosystem — Sender App, Cafe Tablet & Admin",
    image: "/uploads/heykind-module-4.png",
    coverFallback: "/uploads/heykind-cover.png",
    slug: "heykind-digital-gifting-platform",
  },
];

export function StudioMonitorShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // 3D perspective angle flattens subtly as you center the monitor
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-8, -2, 3]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [6, 2, -2]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % MONITOR_PROJECTS.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  const current = MONITOR_PROJECTS[activeIdx];

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#050505] text-white py-24 sm:py-32 overflow-hidden"
    >
      {/* Subtle Crimson Architectural Glow Behind Monitor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto w-[min(92vw,860px)] h-[420px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(37, 99, 235,0.22) 0%, rgba(15, 37, 110,0.12) 48%, rgba(5,5,5,0) 76%)",
          filter: "blur(45px)",
        }}
      />

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Top Switcher Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#60a5fa] mb-2">
              Studio Display
            </p>
            <h2 className="text-[32px] sm:text-[48px] font-semibold tracking-[-0.02em] leading-[1.15]">
              Built for the real screen.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {MONITOR_PROJECTS.map((proj, idx) => (
              <button
                key={proj.slug}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                  idx === activeIdx
                    ? "bg-white text-[#050505] border-white"
                    : "bg-[#141414] text-white/65 border-white/15 hover:text-white"
                }`}
              >
                {proj.name}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Perspective Studio Monitor Frame with Live Scrolling Preview inside */}
        <div style={{ perspective: "1400px" }}>
          <motion.div
            style={{ rotateY, rotateX }}
            className="mx-auto max-w-[960px] will-change-transform"
          >
            {/* Outer Aluminum/Carbon Display Chassis */}
            <div className="relative rounded-[20px] sm:rounded-[28px] p-2.5 sm:p-4 bg-gradient-to-b from-[#2b2b2b] via-[#171717] to-[#0f0f0f] border border-white/15 shadow-[0_40px_120px_rgba(0,0,0,0.85)]">
              {/* Live Scrolling Screen Viewport */}
              <Link
                href={`/projects/${current.slug}`}
                className="group relative block aspect-[16/10] w-full rounded-[12px] sm:rounded-[18px] overflow-hidden bg-[#0a0a0a]"
              >
                <AnimatePresence mode="sync">
                  <motion.div
                    key={current.image}
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    {/* Gentle slow pan inside the monitor screen like atiasilvia.com */}
                    <motion.div
                      initial={{ y: "0%" }}
                      animate={{ y: ["0%", "-12%", "0%"] }}
                      transition={{
                        duration: 4.8,
                        ease: "easeInOut",
                        delay: 0.9,
                      }}
                      className="relative w-full h-[116%]"
                    >
                      <Image
                        src={current.image}
                        alt={current.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 960px"
                        className="object-cover object-top"
                      />
                    </motion.div>
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Subtle Info Bar Inside Bezel */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-6 bg-gradient-to-t from-black/90 via-black/45 to-transparent flex items-center justify-between">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-[#60a5fa] block">
                      {current.name}
                    </span>
                    <span className="text-sm sm:text-base font-medium text-white">
                      {current.subtitle}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-medium text-white group-hover:bg-white group-hover:text-[#050505] transition-colors shrink-0">
                    <span>Open Project</span>
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            </div>

            {/* Minimal Monitor Stand & Ribbed Architectural Pedestal */}
            <div className="flex flex-col items-center">
              <div className="w-28 sm:w-36 h-10 sm:h-14 bg-gradient-to-b from-[#252525] to-[#111111] border-x border-white/10" />
              <div className="w-56 sm:w-72 h-3 rounded-full bg-gradient-to-r from-[#1a1a1a] via-[#323232] to-[#1a1a1a] border border-white/15 shadow-2xl" />
              <div
                aria-hidden="true"
                className="w-full max-w-[740px] h-10 mt-1 border-t border-white/10 opacity-45"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, rgba(37, 99, 235,0.18) 0px, rgba(37, 99, 235,0.18) 1px, transparent 1px, transparent 12px)",
                  maskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)",
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
