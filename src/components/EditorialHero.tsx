"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { HeroWaveCanvas } from "@/components/HeroWaveCanvas";
import { useResumeModal } from "@/context/ResumeModalContext";
import { isUnoptimizedThumb } from "@/lib/thumbnail";

interface EditorialHeroProps {
  profile: {
    name?: string;
    headlineLine1?: string;
    headlineLine2?: string;
    shortBio?: string;
    resumeUrl?: string;
  };
  projects?: Array<{
    slug?: string;
    title?: string;
    thumbnail?: string | null;
  }>;
}

const SWATCH_COLORS = [
  { label: "Pure White", value: "#ffffff" },
  { label: "Electric Cobalt", value: "#3b82f6" },
  { label: "Ice Sky", value: "#60a5fa" },
  { label: "Arctic Tint", value: "#c7d7ff" },
];

const SHOWCASE_SLIDES = [
  {
    noun: "Websites",
    projectTitle: "ATELIER — Premium E-commerce Website",
    image: "/uploads/atelier-cover.png",
    slug: "atelier-premium-ecommerce",
  },
  {
    noun: "Apps",
    projectTitle: "DEALR — Deals App Case Study",
    image: "/uploads/dealr-cover.png",
    slug: "dealr-deals-app",
  },
  {
    noun: "Systems",
    projectTitle: "StockFlow — Inventory & Procurement ERP",
    image: "/uploads/stockflow-cover.jpg",
    slug: "stockflow-inventory-procurement-erp",
  },
];

export function EditorialHero({ profile, projects = [] }: EditorialHeroProps) {
  const { openResumeModal, prefetchResume } = useResumeModal();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Scroll parallax matching atiasilvia.com (.hero-inner & .hero-shot)
  const heroInnerY = useTransform(scrollYProgress, [0, 1], [0, 95]);
  const heroShotY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  // Interactive Rich-Text Editor State
  const [headingLevel, setHeadingLevel] = useState<
    "Heading 1" | "Heading 2" | "Heading 3"
  >("Heading 1");
  const [headingMenuOpen, setHeadingMenuOpen] = useState(false);
  const [colorMenuOpen, setColorMenuOpen] = useState(false);
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [textColor, setTextColor] = useState("#ffffff");

  // Synchronized Noun + Showcase Index
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 2900);
    return () => clearInterval(interval);
  }, []);

  const slides = SHOWCASE_SLIDES.map((slide) => {
    const matched = projects.find((p) => p.slug === slide.slug);
    return {
      ...slide,
      projectTitle: matched?.title || slide.projectTitle,
      image: matched?.thumbnail || slide.image,
    };
  });
  const currentSlide = slides[slideIdx];
  const heroLine1 = profile?.headlineLine1?.trim() || "Pretty is";
  const heroLine2 = profile?.headlineLine2?.trim() || "the easy part.";
  const watermarkName =
    (profile?.name || "shihab")
      .toLowerCase()
      .replace(/[^a-z]/g, "")
      .slice(0, 10) || "shihab";

  const headingScaleClass =
    headingLevel === "Heading 1"
      ? "text-[34px] sm:text-[52px] lg:text-[64px] xl:text-[72px]"
      : headingLevel === "Heading 2"
      ? "text-[30px] sm:text-[46px] lg:text-[56px] xl:text-[64px]"
      : "text-[26px] sm:text-[40px] lg:text-[48px] xl:text-[56px]";

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[100svh] bg-[#050505] text-white flex flex-col justify-between overflow-hidden pt-24 sm:pt-28 lg:pt-32"
    >
      {/* Main Content Container */}
      <div className="relative z-20 w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 lg:gap-12">
          {/* Left: Interactive Rich-Text Toolbar + Headline */}
          <motion.div
            style={{ y: heroInnerY }}
            className="max-w-[680px] will-change-transform"
          >
            {/* Role Tag */}
            <div className="mb-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-mono uppercase tracking-[0.2em] text-white/75">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] animate-pulse" />
                <span>UX/UI Designer</span>
              </span>
            </div>

            {/* Interactive Rich-Text Editor Toolbar */}
            <div className="relative inline-flex items-center gap-1 px-2.5 py-1.5 mb-2.5 rounded-xl bg-[#141414]/95 border border-white/15 shadow-2xl select-none">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setHeadingMenuOpen((v) => !v);
                    setColorMenuOpen(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-white/85 hover:bg-white/10 transition cursor-pointer"
                >
                  <span>{headingLevel}</span>
                  <ChevronDown size={13} className="text-white/60" />
                </button>
                {headingMenuOpen && (
                  <div className="absolute top-full left-0 mt-1.5 w-32 rounded-xl bg-[#141414] border border-white/15 p-1 shadow-2xl z-30">
                    {(["Heading 1", "Heading 2", "Heading 3"] as const).map(
                      (lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => {
                            setHeadingLevel(lvl);
                            setHeadingMenuOpen(false);
                          }}
                          className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition cursor-pointer ${
                            headingLevel === lvl
                              ? "bg-[#2563eb] text-white font-semibold"
                              : "text-white/75 hover:bg-white/10"
                          }`}
                        >
                          {lvl}
                        </button>
                      )
                    )}
                  </div>
                )}
              </div>

              <span className="w-px h-4 bg-white/15 mx-1" />

              <button
                type="button"
                onClick={() => setIsBold((v) => !v)}
                title="Toggle Bold"
                className={`w-7 h-7 rounded-lg text-xs font-extrabold flex items-center justify-center transition cursor-pointer ${
                  isBold
                    ? "bg-white/20 text-white"
                    : "text-white/65 hover:text-white hover:bg-white/10"
                }`}
              >
                B
              </button>

              <button
                type="button"
                onClick={() => setIsItalic((v) => !v)}
                title="Toggle Editorial Serif Italic"
                className={`w-7 h-7 rounded-lg text-sm font-editorial italic flex items-center justify-center transition cursor-pointer ${
                  isItalic
                    ? "bg-white/20 text-white"
                    : "text-white/65 hover:text-white hover:bg-white/10"
                }`}
              >
                I
              </button>

              <button
                type="button"
                onClick={() => setIsUnderline((v) => !v)}
                title="Toggle Crimson Underline"
                className={`w-7 h-7 rounded-lg text-xs underline underline-offset-4 flex items-center justify-center transition cursor-pointer ${
                  isUnderline
                    ? "bg-white/20 text-white"
                    : "text-white/65 hover:text-white hover:bg-white/10"
                }`}
              >
                U
              </button>

              <span className="w-px h-4 bg-white/15 mx-1" />

              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setColorMenuOpen((v) => !v);
                    setHeadingMenuOpen(false);
                  }}
                  title="Text Color"
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold hover:bg-white/10 transition cursor-pointer"
                  style={{ color: textColor }}
                >
                  <span>A</span>
                  <ChevronDown size={12} className="text-white/60" />
                </button>
                {colorMenuOpen && (
                  <div className="absolute top-full right-0 mt-1.5 flex items-center gap-2 rounded-xl bg-[#141414] border border-white/15 p-2 shadow-2xl z-30">
                    {SWATCH_COLORS.map((swatch) => (
                      <button
                        key={swatch.value}
                        type="button"
                        title={swatch.label}
                        onClick={() => {
                          setTextColor(swatch.value);
                          setColorMenuOpen(false);
                        }}
                        className={`w-5 h-5 rounded-full border transition-transform hover:scale-110 cursor-pointer ${
                          textColor === swatch.value
                            ? "border-white scale-110 ring-2 ring-white/30"
                            : "border-white/25"
                        }`}
                        style={{ backgroundColor: swatch.value }}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Hero Display Title */}
            <h1 className="text-[34px] sm:text-[52px] lg:text-[64px] xl:text-[72px] font-semibold leading-[1.15] tracking-[-0.02em]">
              <span
                className={`inline-block px-3 py-0.5 rounded-xl bg-white/[0.08] transition-all duration-300 ${headingScaleClass} ${
                  isItalic ? "font-editorial italic pr-4" : ""
                } ${isBold ? "font-extrabold" : "font-semibold"} ${
                  isUnderline
                    ? "underline decoration-[#2563eb] decoration-[4px] underline-offset-[10px]"
                    : ""
                }`}
                style={{ color: textColor }}
              >
                {heroLine1}
              </span>
              <br />
              <span className="block mt-1">{heroLine2}</span>
              <span className="mt-1 flex items-center gap-2.5 sm:gap-3.5 flex-nowrap whitespace-nowrap h-[1.22em]">
                <span className="text-white/45 shrink-0">I design</span>
                <span className="relative inline-flex items-center w-[170px] sm:w-[270px] lg:w-[340px] h-[1.22em] overflow-hidden shrink-0">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentSlide.noun}
                      initial={{ y: "85%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "-85%", opacity: 0 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-block text-white whitespace-nowrap"
                    >
                      {currentSlide.noun}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </span>
            </h1>

            {/* Subtle Quick Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a href="#work" className="editorial-pill-btn">
                <ArrowUpRight size={17} className="pill-arrow rotate-90" />
                <span className="pill-label">Selected Work</span>
              </a>

              {profile?.resumeUrl && (
                <button
                  type="button"
                  onClick={openResumeModal}
                  onMouseEnter={prefetchResume}
                  onFocus={prefetchResume}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/20 text-sm font-medium text-white/85 hover:text-white hover:border-white/50 transition cursor-pointer"
                >
                  <span>View Resume</span>
                  <ArrowUpRight size={15} />
                </button>
              )}
            </div>
          </motion.div>

          {/* Right: Synchronized Showcase Frame */}
          <motion.div
            style={{ y: heroShotY }}
            className="w-full lg:w-[440px] xl:w-[490px] shrink-0 will-change-transform"
          >
            <Link
              href={`/projects/${currentSlide.slug}`}
              className="group block relative aspect-[808/632] w-full rounded-2xl overflow-hidden bg-[#121212] border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.image}
                  initial={{ y: 24, opacity: 0, scale: 1.03 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: -24, opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={currentSlide.image}
                    alt={currentSlide.projectTitle}
                    fill
                    priority
                    unoptimized={isUnoptimizedThumb(currentSlide.image)}
                    sizes="(max-width: 1024px) 100vw, 500px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Bottom Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/35 to-transparent flex items-center justify-between">
                <span className="text-xs font-medium text-white/90 tracking-tight">
                  {currentSlide.projectTitle}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-white/75 group-hover:text-white">
                  Open <ArrowUpRight size={12} />
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bottom: WebGL Crimson Wave + Giant Color-Dodge Name Watermark */}
      <div className="relative mt-8 sm:mt-10 lg:mt-6 pt-8 sm:pt-12">
        <HeroWaveCanvas />
        <motion.div
          style={{ y: watermarkY }}
          aria-hidden="true"
          className="relative z-10 w-full text-center select-none pointer-events-none overflow-hidden leading-[0.82] -mb-[1.5vw]"
        >
          <span
            className="font-editorial font-semibold lowercase block tracking-[-0.03em] mix-blend-color-dodge"
            style={{
              fontSize: "clamp(100px, 22vw, 350px)",
              backgroundImage:
                "radial-gradient(ellipse 75% 70% at 50% 65%, #c7d7ff 0%, rgba(165,196,255,0.58) 60%, rgba(255,255,255,0.22) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {watermarkName}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
