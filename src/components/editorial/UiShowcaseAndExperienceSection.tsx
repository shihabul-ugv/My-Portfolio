"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { CERTIFICATES } from "@/lib/certificates";

interface Props {
  experiences: any[];
  skills: any[];
}

const RING_SHOTS = [
  { src: "/uploads/atelier-hero.png", label: "ATELIER Hero" },
  { src: "/uploads/dealr-hero.png", label: "DEALR Mobile" },
  { src: "/uploads/solea-hero.png", label: "SOLÉA Resort" },
  { src: "/uploads/heykind-hero.png", label: "HeyKind App" },
  { src: "/uploads/mauritius-travel-hero.png", label: "Mauritius Travel" },
  { src: "/uploads/memorial-moments-hero.png", label: "Memorial Moments" },
  { src: "/uploads/atelier-desktop.png", label: "ATELIER Desktop" },
  { src: "/uploads/dealr-module-6.png", label: "DEALR Offers" },
  { src: "/uploads/solea-module-2.png", label: "SOLÉA Booking" },
  { src: "/uploads/heykind-module-4.png", label: "HeyKind Cards" },
  { src: "/uploads/atelier-discovery.png", label: "ATELIER Categories" },
  { src: "/uploads/dealr-module-9.png", label: "DEALR Voucher" },
];

export function UiShowcaseAndExperienceSection({ experiences, skills }: Props) {
  const safeExperiences =
    Array.isArray(experiences) && experiences.length > 0
      ? experiences
      : [
          {
            id: "default-exp",
            role: "UI/UX Designer",
            company: "SparkTech Agency",
            period: "June 2024 - Present",
            description:
              "Leading end-to-end UX/UI design initiatives, developing design systems, user flows, interactive prototypes, and production-ready Figma specifications.",
          },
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
      {/* 1. Orbiting UI Shots Showcase Ring */}
      <section className="relative bg-[#050505] text-white py-20 sm:py-36 overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="relative mx-auto w-[300px] h-[300px] sm:w-[580px] sm:h-[580px] md:w-[740px] md:h-[740px] flex items-center justify-center">
            {/* Rotating Outer UI Tiles Ring */}
            <div className="absolute inset-0 animate-spin-very-slow">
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
            </div>

            {/* Center Statement Inside Ring */}
            <div className="relative z-10 text-center max-w-[165px] sm:max-w-[360px] md:max-w-[420px] px-2">
              <p className="text-[9px] sm:text-[11px] font-mono uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#f57468] mb-2 sm:mb-3">
                UI Craft &amp; Systems
              </p>
              <h2 className="text-[19px] sm:text-[38px] md:text-[48px] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
                Crafting interfaces.
                <span className="block text-white/50 mt-1">
                  Built for real users.
                </span>
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Experience & Career Timeline */}
      <section
        id="experience"
        className="relative bg-[#050505] text-white py-24 sm:py-32 overflow-hidden scroll-mt-10"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
            {/* Left Stacked Angled UI Previews */}
            <div className="lg:col-span-5 relative h-[320px] sm:h-[440px] flex items-center justify-center">
              <div className="relative w-52 sm:w-72 aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 bg-[#121212] shadow-2xl -rotate-6 -translate-x-6 sm:-translate-x-10 -translate-y-8 sm:-translate-y-10 transition-transform duration-500 hover:rotate-0">
                <Image
                  src="/uploads/atelier-desktop.png"
                  alt="ATELIER UI Preview"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="relative w-52 sm:w-72 aspect-[4/3] rounded-2xl overflow-hidden border border-white/20 bg-[#121212] shadow-2xl rotate-6 translate-x-4 sm:translate-x-6 translate-y-10 sm:translate-y-12 transition-transform duration-500 hover:rotate-0">
                <Image
                  src="/uploads/dealr-hero.png"
                  alt="DEALR UI Preview"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Experience & Academic Typography */}
            <div className="lg:col-span-7 space-y-12">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#f57468] mb-3">
                  Experience
                </p>
                <h2 className="text-[36px] sm:text-[50px] font-semibold tracking-[-0.02em] leading-[1.15]">
                  Where I&apos;ve shaped products.
                </h2>
              </div>

              <div className="space-y-10 border-t border-white/10 pt-8">
                {safeExperiences.map((exp, idx) => (
                  <div
                    key={exp.id || idx}
                    className="group"
                  >
                    <p className="text-xs font-mono uppercase tracking-widest text-white/45 mb-2">
                      {exp.period}
                    </p>
                    <h3 className="text-[28px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.15] tracking-tight text-white group-hover:text-[#f57468] transition-colors">
                      {exp.company} — {exp.role}
                    </h3>
                    <p className="mt-3 text-[15px] sm:text-[17px] leading-[1.6] text-white/60 max-w-xl">
                      {exp.description}
                    </p>
                  </div>
                ))}

                {/* Academic Note */}
                <div className="pt-4 border-t border-white/10">
                  <p className="text-xs font-mono uppercase tracking-widest text-white/45 mb-2">
                    2020 — 2024 &bull; Education
                  </p>
                  <h3 className="text-[24px] sm:text-[30px] font-medium leading-snug text-white/90">
                    B.Sc. in Computer Science &amp; Engineering
                  </h3>
                  <p className="mt-1 text-sm text-white/55">
                    University of Global Village (UGV), Barishal
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Credentials (Microsoft & IBM) + Core Skills Grid (Brands Grid Inspired) */}
      <section
        id="certifications"
        className="relative bg-[#050505] text-white py-24 sm:py-32 scroll-mt-10"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Heading */}
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#f57468]">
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
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#f57468] transition-colors"
                >
                  <span>Full Biography &amp; Credentials</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>

            {/* Right Cards Grid */}
            <div className="lg:col-span-8 space-y-6">
              {/* Verified Microsoft & IBM Certificate Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {CERTIFICATES.map((cert) => (
                  <a
                    key={cert.id}
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-[#f0f0f0]/[0.05] border border-[#f0f0f0]/[0.12] hover:border-[#d82a21]/60 hover:bg-[#f0f0f0]/[0.08] transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#f57468]">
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

                      <h3 className="text-lg font-medium text-white group-hover:text-[#f57468] transition-colors">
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
                  </a>
                ))}
              </div>

              {/* 3x3 Frosted Skill Tiles */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {safeSkills.map((skill, idx) => (
                  <div
                    key={skill.id || idx}
                    className="h-28 sm:h-32 rounded-xl bg-[#f0f0f0]/[0.05] border border-[#f0f0f0]/[0.12] hover:border-white/30 flex flex-col items-center justify-center p-4 text-center transition-colors"
                  >
                    <span className="text-[10px] font-mono text-white/35 mb-1.5">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base sm:text-lg font-medium text-white/90 tracking-tight">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
