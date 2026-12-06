"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { CERTIFICATES } from "@/lib/certificates";

interface Props {
  experiences: any[];
  academics?: any[];
  skills: any[];
}

// Sweeping curved arc coordinates (parabolic sag + tilt matching atiasilvia's arc)
const ARC_SHOTS = [
  { src: "/uploads/atelier-cover.png", label: "ATELIER Cover", yOffset: 95, rot: -18 },
  { src: "/uploads/dealr-cover.png", label: "DEALR Cover", yOffset: 44, rot: -11 },
  { src: "/uploads/solea-cover.png", label: "SOLÉA® Cover", yOffset: 10, rot: -4 },
  { src: "/uploads/heykind-cover.png", label: "HeyKind Cover", yOffset: -2, rot: 2 },
  { src: "/uploads/mauritius-cover.png", label: "Mauritius Cover", yOffset: 14, rot: 8 },
  { src: "/uploads/memorial-cover.png", label: "Memorial Cover", yOffset: 46, rot: 14 },
  { src: "/uploads/atelier-desktop.png", label: "ATELIER Desktop", yOffset: 98, rot: 20 },
];

const RING_SHOTS = [
  { src: "/uploads/atelier-cover.png", label: "ATELIER Cover" },
  { src: "/uploads/dealr-cover.png", label: "DEALR Cover" },
  { src: "/uploads/solea-cover.png", label: "SOLÉA Cover" },
  { src: "/uploads/heykind-cover.png", label: "HeyKind Cover" },
  { src: "/uploads/mauritius-cover.png", label: "Mauritius Travel" },
  { src: "/uploads/memorial-cover.png", label: "Memorial Moments" },
  { src: "/uploads/atelier-desktop.png", label: "ATELIER Desktop" },
  { src: "/uploads/dealr-module-6.png", label: "DEALR Offers" },
  { src: "/uploads/solea-module-2.png", label: "SOLÉA Booking" },
  { src: "/uploads/heykind-module-4.png", label: "HeyKind Cards" },
  { src: "/uploads/atelier-discovery.png", label: "ATELIER Categories" },
  { src: "/uploads/dealr-module-9.png", label: "DEALR Voucher" },
];

// Experience half-ring angled thumbnails on the left (atiasilvia TILTS = [-14, 12, -9, 15, -11])
const HALF_RING_WORK = [
  { src: "/uploads/atelier-cover.png", alt: "ATELIER", angleDeg: -58, tiltDeg: -14, x: -24 },
  { src: "/uploads/dealr-cover.png", alt: "DEALR", angleDeg: -28, tiltDeg: 12, x: 56 },
  { src: "/uploads/solea-cover.png", alt: "SOLÉA", angleDeg: 0, tiltDeg: -9, x: 96 },
  { src: "/uploads/heykind-cover.png", alt: "HeyKind", angleDeg: 28, tiltDeg: 15, x: 54 },
  { src: "/uploads/mauritius-cover.png", alt: "Mauritius", angleDeg: 58, tiltDeg: -11, x: -22 },
];

export function UiShowcaseAndExperienceSection({
  experiences,
  academics = [],
  skills,
}: Props) {
  const arcRef = useRef<HTMLElement>(null);
  const ringRef = useRef<HTMLElement>(null);
  const expRef = useRef<HTMLElement>(null);
  const expItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeExpIndex, setActiveExpIndex] = useState(0);

  // 1. Scroll-driven Craft Arc sweep
  const { scrollYProgress: arcRaw } = useScroll({
    target: arcRef,
    offset: ["start end", "end start"],
  });
  const arcProgress = useSpring(arcRaw, { stiffness: 90, damping: 24 });
  const arcX = useTransform(arcProgress, [0, 1], ["-12%", "10%"]);
  const arcRotate = useTransform(arcProgress, [0, 1], [-2, 2]);

  // 2. Scroll-driven Ring orbit & expand
  const { scrollYProgress: ringRaw } = useScroll({
    target: ringRef,
    offset: ["start end", "end start"],
  });
  const ringProgress = useSpring(ringRaw, { stiffness: 85, damping: 24 });
  const ringRotation = useTransform(ringProgress, [0, 1], [-40, 85]);
  const ringScale = useTransform(ringProgress, [0, 0.35, 0.75, 1], [0.84, 1, 1, 0.92]);

  // 3. Scroll-driven Experience Half-Ring parallax & active item lighting
  const { scrollYProgress: expRaw } = useScroll({
    target: expRef,
    offset: ["start end", "end start"],
  });
  const expProgress = useSpring(expRaw, { stiffness: 90, damping: 24 });
  const halfRingY = useTransform(expProgress, [0, 1], [65, -65]);
  const halfRingRot = useTransform(expProgress, [0, 1], [-8, 8]);

  useEffect(() => {
    const onScroll = () => {
      const centerY = window.innerHeight * 0.5;
      let best = 0;
      let bestDist = Infinity;
      expItemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const mid = rect.top + rect.height / 2;
        const dist = Math.abs(mid - centerY);
        if (dist < bestDist) {
          bestDist = dist;
          best = idx;
        }
      });
      setActiveExpIndex(best);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [experiences]);

  const safeExperiences =
    Array.isArray(experiences) && experiences.length > 0
      ? experiences
      : [
          {
            id: "default-exp",
            role: "UX/UI Designer",
            company: "SparkTech Agency",
            period: "June 2024 - Present",
            description:
              "Leading end-to-end UX/UI design initiatives, developing design systems, user flows, interactive prototypes, and production-ready Figma specifications.",
          },
        ];

  const safeAcademics =
    Array.isArray(academics) && academics.length > 0
      ? academics
      : [
          {
            id: "edu-ugv",
            period: "2020 - 2024",
            degree: "B.Sc. in Computer Science & Engineering",
            institution: "University of Global Village (UGV), Barishal",
            description:
              "Specialized in Human-Computer Interaction (HCI), UI Architecture, Software Engineering, and Product Systems.",
          },
        ];

  const careerEntries = [
    ...safeExperiences.map((exp, idx) => ({
      id: exp.id || `exp-${idx}`,
      period: exp.period,
      headline: `${exp.company} — ${exp.role}`,
      sub: exp.description,
    })),
    ...safeAcademics.map((edu, idx) => ({
      id: edu.id || `edu-${idx}`,
      period: `${edu.period} • Education`,
      headline: edu.degree,
      sub: edu.institution
        ? `${edu.institution}${edu.description ? ` — ${edu.description}` : ""}`
        : edu.description || "",
    })),
  ];

  const safeSkills =
    Array.isArray(skills) && skills.length > 0
      ? skills
      : [
          { id: "1", name: "UI Design" },
          { id: "2", name: "UX Research" },
          { id: "3", name: "Wireframing" },
          { id: "4", name: "Figma" },
          { id: "5", name: "Design Systems" },
          { id: "6", name: "Prototyping" },
        ];

  return (
    <>
      {/* 1. Curved UI Craft Arc (scroll-driven parabolic sweep) */}
      <section
        ref={arcRef}
        className="relative bg-[#050505] text-white pt-24 pb-28 sm:pt-32 sm:pb-36 overflow-hidden"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 mb-12 sm:mb-20">
          <h2 className="text-[36px] sm:text-[56px] lg:text-[72px] font-semibold leading-[1.12] tracking-[-0.02em]">
            <span className="block text-white">Beyond screens,</span>
            <span className="block text-white/45">I craft systems.</span>
          </h2>
        </div>

        <motion.div
          style={{ x: arcX, rotate: arcRotate }}
          className="flex items-center justify-center gap-4 sm:gap-8 px-4 pb-20 will-change-transform"
        >
          {ARC_SHOTS.map((shot, i) => (
            <div
              key={shot.src + i}
              className="w-36 h-36 sm:w-56 sm:h-56 md:w-64 md:h-64 shrink-0 rounded-2xl overflow-hidden border border-white/15 bg-[#121212] shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:scale-105"
              style={{
                transform: `translateY(${shot.yOffset}px) rotate(${shot.rot}deg)`,
              }}
            >
              <Image
                src={shot.src}
                alt={shot.label}
                width={260}
                height={260}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </motion.div>
      </section>

      {/* 2. Sticky Scroll-Reactive Orbiting UI Showcase Ring */}
      <section
        ref={ringRef}
        className="relative bg-[#050505] text-white h-[140svh] sm:h-[160svh] overflow-x-clip"
      >
        <div className="sticky top-0 h-[100svh] flex items-center justify-center px-4 sm:px-8 overflow-hidden">
          <motion.div
            style={{ scale: ringScale }}
            className="relative mx-auto w-[300px] h-[300px] sm:w-[580px] sm:h-[580px] md:w-[740px] md:h-[740px] flex items-center justify-center will-change-transform"
          >
            {/* Scroll-Rotating Outer UI Tiles Ring */}
            <motion.div
              style={{ rotate: ringRotation }}
              className="absolute inset-0 will-change-transform"
            >
              {RING_SHOTS.map((shot, idx) => {
                const angle = (idx / RING_SHOTS.length) * 360;
                return (
                  <div
                    key={shot.src + idx}
                    className="absolute inset-0 flex items-start justify-center pointer-events-none"
                    style={{ transform: `rotate(${angle}deg)` }}
                  >
                    <div
                      className="w-11 h-11 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-lg sm:rounded-xl overflow-hidden border border-white/15 bg-[#121212] shadow-2xl -mt-1 sm:-mt-3"
                      style={{ transform: `rotate(${-angle}deg)` }}
                    >
                      <Image
                        src={shot.src}
                        alt={shot.label}
                        width={120}
                        height={120}
                        className="w-full h-full object-cover opacity-90"
                      />
                    </div>
                  </div>
                );
              })}
            </motion.div>

            {/* Center Statement Inside Ring */}
            <div className="relative z-10 text-center max-w-[165px] sm:max-w-[360px] md:max-w-[420px] px-2">
              <p className="text-[9px] sm:text-[11px] font-mono uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#60a5fa] mb-2 sm:mb-3">
                UI Craft &amp; Systems
              </p>
              <h2 className="text-[19px] sm:text-[38px] md:text-[48px] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
                Crafting interfaces.
                <span className="block text-white/50 mt-1">
                  Built for real users.
                </span>
              </h2>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Experience Section with Left Half-Ring & Active Center Highlighting */}
      <section
        ref={expRef}
        id="experience"
        className="relative bg-[#050505] text-white py-28 sm:py-36 overflow-hidden scroll-mt-10"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
            {/* Left Half-Ring of Angled Work Cards reacting to scroll */}
            <div className="lg:col-span-5 relative h-[360px] sm:h-[520px] flex items-center justify-center lg:justify-start">
              <motion.div
                style={{ y: halfRingY, rotate: halfRingRot }}
                className="relative w-full max-w-[360px] h-full flex flex-col justify-between py-4 will-change-transform"
              >
                {HALF_RING_WORK.map((tile, idx) => (
                  <div
                    key={tile.alt + idx}
                    className="relative w-32 h-24 sm:w-44 sm:h-32 rounded-xl overflow-hidden border border-white/15 bg-[#121212] shadow-2xl mx-auto lg:mx-0"
                    style={{
                      transform: `translateX(${tile.x}px) rotate(${tile.tiltDeg}deg)`,
                    }}
                  >
                    <Image
                      src={tile.src}
                      alt={tile.alt}
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Experience & Academic Entries (Centered Active Item Glows 100%, Others Dim 25%) */}
            <div className="lg:col-span-7 space-y-12">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#60a5fa] mb-3">
                  Experience
                </p>
                <h2 className="text-[36px] sm:text-[50px] font-semibold tracking-[-0.02em] leading-[1.15]">
                  Where I&apos;ve shaped products.
                </h2>
              </div>

              <div className="space-y-12 border-t border-white/10 pt-8">
                {careerEntries.map((entry, idx) => {
                  const isActive = idx === activeExpIndex;
                  return (
                    <div
                      key={entry.id}
                      ref={(el) => {
                        expItemRefs.current[idx] = el;
                      }}
                      onMouseEnter={() => setActiveExpIndex(idx)}
                      className={`transition-opacity duration-300 cursor-default ${
                        isActive ? "opacity-100" : "opacity-25 hover:opacity-75"
                      }`}
                    >
                      <p className="text-xs font-mono uppercase tracking-widest text-[#60a5fa] mb-2">
                        {entry.period}
                      </p>
                      <h3 className="text-[28px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.15] tracking-tight text-white">
                        {entry.headline}
                      </h3>
                      <p className="mt-3 text-[15px] sm:text-[17px] leading-[1.6] text-white/70 max-w-xl">
                        {entry.sub}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Credentials & Skills Grid with Bottom-Up Clip-Path Wipe Open */}
      <section
        id="certifications"
        className="relative bg-[#050505] text-white py-24 sm:py-32 scroll-mt-10"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Heading */}
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#60a5fa]">
                Accreditations &amp; Stack
              </p>
              <h2 className="text-[36px] sm:text-[48px] lg:text-[58px] font-semibold leading-[1.1] tracking-[-0.02em]">
                Verified{" "}
                <span className="block text-white/45">
                  Craft &amp; Skills.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-white/55 leading-relaxed">
                Industry-verified training from Microsoft &amp; IBM paired with
                hands-on product design capabilities.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#60a5fa] transition-colors"
                >
                  <span>Full Biography &amp; Credentials</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>

            {/* Right Cards Grid with Curtain Clip-Path Wipe */}
            <div className="lg:col-span-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {CERTIFICATES.map((cert, idx) => (
                  <motion.a
                    key={cert.id}
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{
                      clipPath: "inset(100% 0% 0% 0% round 16px)",
                      y: 36,
                    }}
                    whileInView={{
                      clipPath: "inset(0% 0% 0% 0% round 16px)",
                      y: 0,
                    }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.85,
                      delay: idx * 0.08,
                      ease: [0.17, 0.84, 0.44, 1],
                    }}
                    className="group flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-[#f0f0f0]/[0.05] border border-[#f0f0f0]/[0.12] hover:border-[#2563eb]/60 hover:bg-[#f0f0f0]/[0.08] transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#60a5fa]">
                          <Sparkles size={13} />
                          {cert.issuer} Certified
                        </span>
                        <span className="text-[11px] font-mono text-white/45">
                          {cert.issueDate}
                        </span>
                      </div>

                      <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-black/50 border border-white/10 mb-4">
                        <Image
                          src={cert.image}
                          alt={`${cert.issuer} ${cert.title}`}
                          fill
                          unoptimized
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      <h3 className="text-lg font-medium text-white group-hover:text-[#60a5fa] transition-colors">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/55">
                      <span className="font-mono">
                        ID: {cert.verificationId}
                      </span>
                      <span className="inline-flex items-center gap-1 text-white group-hover:translate-x-0.5 transition-transform">
                        Verify <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Staggered Wipe-Open Skill Tiles */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {safeSkills.map((skill, idx) => (
                  <motion.div
                    key={skill.id || idx}
                    initial={{
                      clipPath: "inset(100% 0% 0% 0% round 12px)",
                      y: 28,
                    }}
                    whileInView={{
                      clipPath: "inset(0% 0% 0% 0% round 12px)",
                      y: 0,
                    }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.75,
                      delay: 0.06 + idx * 0.06,
                      ease: [0.17, 0.84, 0.44, 1],
                    }}
                    className="h-28 sm:h-32 rounded-xl bg-[#f0f0f0]/[0.05] border border-[#f0f0f0]/[0.12] hover:border-white/30 flex flex-col items-center justify-center p-4 text-center transition-colors"
                  >
                    <span className="text-[10px] font-mono text-white/35 mb-1.5">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base sm:text-lg font-medium text-white/90 tracking-tight">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
