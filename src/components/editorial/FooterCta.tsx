"use client";

import { useEffect, useRef, useState } from "react";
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

  // Interactive Lamp States matching atiasilvia.com (.workspace.is-on / .is-off / .is-switched)
  const [lampOn, setLampOn] = useState(false);
  const [switchedByHand, setSwitchedByHand] = useState(false);
  const [lampHovered, setLampHovered] = useState(false);
  const [animCycle, setAnimCycle] = useState(0);
  const lampRef = useRef<HTMLDivElement>(null);

  const emailToUse = profile?.email || "shihabulislam.ugv@gmail.com";

  // Trigger startup fluorescent buzz/flicker automatically when scrolled into view
  useEffect(() => {
    const el = lampRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !switchedByHand) {
            setLampOn(true);
          }
        });
      },
      { threshold: 0.45 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [switchedByHand]);

  const handleToggleLamp = () => {
    setSwitchedByHand(true);
    setLampOn((prev) => {
      const next = !prev;
      if (next) {
        setAnimCycle((c) => c + 1);
      }
      return next;
    });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailToUse);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const bulbClassName = !lampOn
    ? "lamp-bulb-off transition-opacity duration-200"
    : switchedByHand
    ? "lamp-bulb-reswitched"
    : "lamp-bulb-on";

  return (
    <footer
      id="contact"
      className="relative bg-[#050505] text-white pt-16 sm:pt-24 pb-0 overflow-hidden scroll-mt-10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Rounded #141414 CTA Card with Glowing Crimson-Coral Top Beam */}
        <div className="relative rounded-[28px] sm:rounded-[32px] bg-[#141414] border border-white/10 p-8 sm:p-14 md:p-16 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-0 right-0 h-[360px]"
            style={{
              background:
                "linear-gradient(176deg, rgba(37, 99, 235,0.45) 0%, rgba(56, 189, 248,0.22) 34%, rgba(20,20,20,0) 76%)",
            }}
          />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-white/75 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#2563eb] shadow-[0_0_12px_#2563eb]" />
              <span>IDEA &rarr; REALITY</span>
            </div>

            <h2 className="text-[34px] sm:text-[52px] md:text-[64px] font-normal leading-[1.14] tracking-[-0.02em] text-white mb-10">
              Got a great idea you want to{" "}
              <span className="text-white/60">bring to life?</span>
            </h2>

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
      </div>

      {/* Interactive Workspace Desk Illustration + Toggleable Flickering Lamp */}
      <div
        ref={lampRef}
        className="relative w-full max-w-[1440px] mx-auto mt-6 select-none lamp-group"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 420"
          fill="none"
          className="w-full h-auto block"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="workspace-stroke"
              x1="0"
              y1="90"
              x2="0"
              y2="400"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#2563eb" />
              <stop offset="0.55" stopColor="#1d4ed8" />
              <stop offset="1" stopColor="#0f256e" />
            </linearGradient>

            <radialGradient
              id="bulb-glow-gradient"
              cx="1096"
              cy="226"
              r="128"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#F7D875" stopOpacity="0.6" />
              <stop offset="0.32" stopColor="#F7D875" stopOpacity="0.22" />
              <stop offset="0.7" stopColor="#F7D875" stopOpacity="0.06" />
              <stop offset="1" stopColor="#F7D875" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle Flowing Organic Desk Line */}
          <path
            d="M0 390 C 160 375, 290 404, 470 388 C 650 372, 830 400, 1020 385 C 1180 374, 1320 398, 1440 384"
            stroke="url(#workspace-stroke)"
            strokeWidth="1.6"
          />

          {/* 1. Open Sketchbook + Pencil (Left) */}
          <g stroke="url(#workspace-stroke)" strokeWidth="1.6" strokeLinejoin="round">
            <path d="M88 338 L 210 318 L 222 382 L 96 402 Z" />
            <path d="M210 318 L 328 334 L 316 394 L 222 382" />
            {/* Wireframe Sketches Inside Book */}
            <rect x="115" y="346" width="38" height="24" rx="2" transform="rotate(-8 115 346)" />
            <line x1="115" y1="346" x2="152" y2="365" />
            <line x1="150" y1="341" x2="119" y2="370" />
            <rect x="234" y="336" width="26" height="18" rx="2" transform="rotate(6 234 336)" />
            <rect x="268" y="340" width="26" height="18" rx="2" transform="rotate(6 268 340)" />
            <line x1="234" y1="366" x2="294" y2="372" />
            {/* Stylus Pen Resting Below Book */}
            <path d="M168 408 L 325 390 L 328 398 L 170 416 Z" />
          </g>

          {/* 2. Studio Monitor + Design Canvas (Center-Left) */}
          <g stroke="url(#workspace-stroke)" strokeWidth="1.8" strokeLinejoin="round">
            <rect x="394" y="138" width="286" height="196" rx="10" />
            <rect x="406" y="150" width="262" height="164" rx="4" />
            {/* UI Layout Frames Inside Monitor */}
            <rect x="422" y="166" width="44" height="128" rx="3" />
            <line x1="430" y1="184" x2="458" y2="184" />
            <line x1="430" y1="196" x2="454" y2="196" />
            <line x1="430" y1="208" x2="458" y2="208" />
            <rect x="478" y="166" width="122" height="128" rx="3" />
            <path d="M478 242 C 510 210, 560 264, 600 226" />
            <rect x="610" y="166" width="42" height="36" rx="3" />
            <rect x="610" y="212" width="42" height="36" rx="3" />
            <rect x="610" y="258" width="42" height="36" rx="3" />
            {/* Monitor Stand */}
            <path d="M518 334 C 516 358, 496 376, 474 384 L 598 384 C 576 376, 558 358, 556 334" />
          </g>

          {/* 3. Angled Drawing Tablet + Vertical Stylus (Center) */}
          <g stroke="url(#workspace-stroke)" strokeWidth="1.6" strokeLinejoin="round">
            <path d="M724 274 L 928 292 L 908 396 L 694 378 Z" />
            <path d="M742 292 L 882 304 L 868 378 L 728 366 Z" />
            <circle cx="718" cy="322" r="5" />
            <circle cx="715" cy="338" r="5" />
            {/* Tablet Back Kickstand & Pen */}
            <path d="M928 292 L 948 394 L 910 396" />
            <path d="M874 366 L 916 254 L 924 257 L 882 370 Z" />
          </g>

          {/* 4. Coffee Mug (Next to Lamp) */}
          <g stroke="url(#workspace-stroke)" strokeWidth="1.6" strokeLinejoin="round">
            <path d="M976 334 L 1034 334 L 1028 396 C 1028 402, 982 402, 982 396 Z" />
            <ellipse cx="1005" cy="334" rx="29" ry="7" />
            <path d="M1033 346 C 1054 346, 1054 380, 1030 380" />
          </g>

          {/* 5. Lamp Bulb Light Layer (drawn BEHIND lampshade lines for natural occlusion) */}
          <g key={animCycle} className={bulbClassName}>
            <circle
              cx="1096"
              cy="226"
              r="128"
              fill="url(#bulb-glow-gradient)"
              style={{ mixBlendMode: "screen" }}
            />
            <circle cx="1096" cy="226" r="22" fill="#F7D875" opacity="0.08" />
            <circle cx="1096" cy="226" r="17" fill="#F7D875" opacity="0.18" />
            <circle cx="1096" cy="226" r="12.5" fill="#F7D875" />
          </g>

          {/* 6. Articulated Desk Lamp (Drawn Over Bulb Glow) */}
          <g stroke="url(#workspace-stroke)" strokeWidth="1.8" strokeLinejoin="round">
            {/* Lamp Base & Lower Arm */}
            <ellipse cx="1136" cy="392" rx="54" ry="12" fill="#050505" />
            <line x1="1132" y1="382" x2="1196" y2="296" />
            <line x1="1142" y1="382" x2="1204" y2="298" />
            <circle cx="1202" cy="292" r="8" fill="#050505" />
            {/* Upper Arm */}
            <line x1="1198" y1="286" x2="1126" y2="210" />
            <line x1="1206" y1="282" x2="1132" y2="204" />
            {/* Shade Neck & Conical Hood */}
            <path d="M1110 182 L 1138 206 L 1126 218 L 1098 194 Z" fill="#050505" />
            <path
              d="M1070 218 C 1072 192, 1094 176, 1118 184 L 1144 218 L 1068 232 Z"
              fill="#050505"
            />
          </g>

          {/* 7. Potted Plant (Right) */}
          <g stroke="url(#workspace-stroke)" strokeWidth="1.6" strokeLinejoin="round">
            <path d="M1274 334 L 1344 334 L 1334 398 L 1284 398 Z" />
            <path d="M1308 334 L 1300 264" />
            <path d="M1309 334 L 1320 278" />
            <path d="M1308 334 L 1284 288" />
            <ellipse cx="1276" cy="276" rx="18" ry="12" transform="rotate(-18 1276 276)" />
            <ellipse cx="1302" cy="252" rx="18" ry="11" transform="rotate(10 1302 252)" />
            <ellipse cx="1334" cy="268" rx="19" ry="11" transform="rotate(-14 1334 268)" />
            <ellipse cx="1282" cy="306" rx="16" ry="10" transform="rotate(20 1282 306)" />
            <ellipse cx="1336" cy="304" rx="16" ry="10" transform="rotate(-22 1336 304)" />
          </g>
        </svg>

        {/* Interactive Clickable Lamp Switch Hitbox + Floating Light Pill Tooltip */}
        <button
          type="button"
          onClick={handleToggleLamp}
          onMouseEnter={() => setLampHovered(true)}
          onMouseLeave={() => setLampHovered(false)}
          aria-label="Desk lamp"
          aria-pressed={lampOn}
          className="absolute cursor-pointer focus:outline-none"
          style={{
            left: "78.8%",
            top: "64%",
            width: "max(64px, 14%)",
            height: "max(64px, 52%)",
            transform: "translate(-50%, -50%)",
            borderRadius: "24px",
          }}
        >
          <span
            className={`pointer-events-none absolute left-1/2 bottom-[calc(100%-6px)] -translate-x-1/2 px-3 py-1 rounded-md bg-[#e6e6e6] text-[#050505] text-xs font-medium whitespace-nowrap shadow-xl transition-all duration-150 ${
              lampHovered
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-1.5"
            }`}
          >
            {lampOn ? "Turn the lamp off" : "Turn the lamp on"}
          </span>
        </button>
      </div>
    </footer>
  );
}
