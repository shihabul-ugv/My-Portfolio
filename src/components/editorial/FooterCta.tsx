"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useResumeModal } from "@/context/ResumeModalContext";

interface FooterCtaProps {
  profile: {
    name?: string;
    email?: string;
    resumeUrl?: string;
  };
}

export function FooterCta({ profile }: FooterCtaProps) {
  const { openResumeModal, prefetchResume } = useResumeModal();
  const [copied, setCopied] = useState(false);
  const [lampOn, setLampOn] = useState(true);

  const emailToUse = profile?.email || "shihabulislam.ugv@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailToUse);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <footer
      id="contact"
      className="relative bg-[#050505] text-white pt-16 sm:pt-24 pb-0 overflow-hidden scroll-mt-10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Rounded #141414 CTA Card with Glowing Crimson-Coral Beam */}
        <div className="relative rounded-[28px] sm:rounded-[32px] bg-[#141414] border border-white/10 p-8 sm:p-14 md:p-16 overflow-hidden">
          {/* Angled Crimson/Coral Top Beam */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-0 right-0 h-[340px]"
            style={{
              background:
                "radial-gradient(ellipse 80% 75% at 38% 0%, rgba(255,125,78,0.34) 0%, rgba(216,42,33,0.48) 38%, rgba(20,20,20,0) 76%)",
            }}
          />

          <div className="relative z-10 max-w-3xl">
            {/* IDEA -> REALITY Eyebrow */}
            <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-white/75 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#d82a21] shadow-[0_0_12px_#d82a21]" />
              <span>IDEA &rarr; REALITY</span>
            </div>

            {/* Big CTA Headline */}
            <h2 className="text-[34px] sm:text-[52px] md:text-[64px] font-normal leading-[1.14] tracking-[-0.02em] text-white mb-10">
              Got a great idea you want to{" "}
              <span className="text-white/60">bring to life?</span>
            </h2>

            {/* Primary White Resume Pill + Copy Email */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              {profile?.resumeUrl && (
                <button
                  type="button"
                  onClick={openResumeModal}
                  onMouseEnter={prefetchResume}
                  onFocus={prefetchResume}
                  className="editorial-pill-btn cursor-pointer"
                >
                  <ArrowUpRight size={17} className="pill-arrow" />
                  <span className="pill-label">View My Resume</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/20 text-sm font-medium text-white/85 hover:border-white/50 hover:text-white transition cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={15} className="text-emerald-400" />
                    <span>Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} />
                    <span>{emailToUse}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Hairline Divider & Social Pills */}
          <div className="relative z-10 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {[
                {
                  label: "LINKEDIN",
                  href: "https://www.linkedin.com/in/md-shihabul-islam404/",
                },
                { label: "MAIL ME", href: `mailto:${emailToUse}` },
                {
                  label: "DRIBBBLE",
                  href: "https://dribbble.com/Shihabul_Islam002",
                },
                {
                  label: "BEHANCE",
                  href: "https://www.behance.net/mdshihabulislam",
                },
                { label: "GITHUB", href: "https://github.com/shihabulislamugv" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.label === "MAIL ME" ? undefined : "_blank"}
                  rel={
                    social.label === "MAIL ME"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="px-5 py-2.5 rounded-full border border-white/20 text-xs font-medium tracking-wider text-white/85 hover:bg-white hover:text-[#050505] hover:border-white transition-all"
                >
                  {social.label}
                </a>
              ))}
            </div>

            <Link
              href="/projects"
              className="text-xs font-mono uppercase tracking-widest text-white/45 hover:text-white transition"
            >
              All Projects &rarr;
            </Link>
          </div>
        </div>

        {/* Footer Credit Row */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40 font-mono">
          <span>
            &copy; {new Date().getFullYear()} Md. Shihabul Islam &bull; UX/UI
            Designer
          </span>
          <span>Dhaka, Bangladesh (UTC+6)</span>
        </div>

        {/* Interactive Crimson Desk Workspace Illustration with Clickable Lamp */}
        <div className="relative mt-6 pt-4 flex flex-col items-center">
          <div className="relative w-full max-w-[920px] select-none">
            {/* Warm Lamp Light Cone when ON */}
            {lampOn && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[13%] sm:right-[16%] top-[24%] w-40 h-40 rounded-full animate-lamp-flicker"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,190,110,0.34) 0%, rgba(216,42,33,0.16) 45%, rgba(5,5,5,0) 75%)",
                  filter: "blur(12px)",
                }}
              />
            )}

            <svg
              viewBox="0 0 920 210"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto"
            >
              {/* Desk Surface */}
              <line
                x1="20"
                y1="196"
                x2="900"
                y2="196"
                stroke="#d82a21"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />

              {/* Sketchbook on Left */}
              <g stroke="#d82a21" strokeWidth="1.5" strokeOpacity="0.65">
                <rect x="110" y="138" width="125" height="58" rx="4" />
                <line x1="172" y1="138" x2="172" y2="196" />
                <line x1="125" y1="156" x2="158" y2="156" />
                <line x1="125" y1="168" x2="155" y2="168" />
                <circle cx="202" cy="166" r="12" />
              </g>

              {/* Center Studio Monitor with Figma UI Frame */}
              <g stroke="#d82a21" strokeWidth="1.6" strokeOpacity="0.8">
                <rect x="315" y="42" width="235" height="134" rx="8" />
                <rect x="326" y="53" width="213" height="106" rx="4" />
                <rect x="338" y="65" width="76" height="82" rx="3" strokeOpacity="0.5" />
                <rect x="424" y="65" width="102" height="36" rx="3" strokeOpacity="0.5" />
                <path d="M430 130 C455 108, 485 142, 518 118" strokeOpacity="0.7" />
                <path d="M412 176 L402 196 M452 176 L462 196 M385 196 L480 196" />
              </g>

              {/* Pen Tablet + Stylus */}
              <g stroke="#d82a21" strokeWidth="1.4" strokeOpacity="0.6">
                <rect x="580" y="148" width="84" height="48" rx="5" />
                <line x1="654" y1="142" x2="672" y2="120" />
              </g>

              {/* Clickable Desk Lamp on Right */}
              <g
                onClick={() => setLampOn((v) => !v)}
                className="cursor-pointer group"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setLampOn((v) => !v);
                }}
                aria-label={lampOn ? "Turn the lamp off" : "Turn the lamp on"}
              >
                <title>
                  {lampOn ? "Turn the lamp off" : "Turn the lamp on"}
                </title>
                <path
                  d="M740 196 L795 196 M768 196 L784 130 L744 82"
                  stroke="#d82a21"
                  strokeWidth="1.8"
                  strokeOpacity="0.85"
                />
                <path
                  d="M726 72 L758 60 L772 88 L718 98 Z"
                  stroke="#d82a21"
                  strokeWidth="1.8"
                  fill={lampOn ? "rgba(255,190,110,0.22)" : "transparent"}
                />
                <circle
                  cx="738"
                  cy="97"
                  r="6"
                  fill={lampOn ? "#ffd28a" : "#2a2a2a"}
                />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </footer>
  );
}
