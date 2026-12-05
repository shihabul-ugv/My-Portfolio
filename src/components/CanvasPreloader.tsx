"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { Check, Play, MousePointer2, Frame, PenTool, Type } from "lucide-react";

const LAYER_ITEMS = [
  "01_Hero_Canvas",
  "02_Selected_Work",
  "03_Design_Process",
  "04_Studio_Showcase",
];

export function CanvasPreloader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [activeLayerIndex, setActiveLayerIndex] = useState(0);
  const [clickingPresent, setClickingPresent] = useState(false);
  const [expanding, setExpanding] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;

    try {
      const seen = sessionStorage.getItem("shihab-loader-seen");
      if (seen === "1") return;
    } catch {
      return;
    }

    setVisible(true);

    const t1 = setTimeout(() => setActiveLayerIndex(1), 350);
    const t2 = setTimeout(() => setActiveLayerIndex(2), 700);
    const t3 = setTimeout(() => setActiveLayerIndex(3), 1050);
    const t4 = setTimeout(() => setActiveLayerIndex(4), 1450);
    const t5 = setTimeout(() => setClickingPresent(true), 1850);
    const t6 = setTimeout(() => setExpanding(true), 2200);
    const t7 = setTimeout(() => {
      try {
        sessionStorage.setItem("shihab-loader-seen", "1");
      } catch {}
      setVisible(false);
    }, 2650);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        dismiss();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
      clearTimeout(t7);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [pathname]);

  const dismiss = () => {
    try {
      sessionStorage.setItem("shihab-loader-seen", "1");
    } catch {}
    setExpanding(true);
    setTimeout(() => setVisible(false), 320);
  };

  if (pathname !== "/") return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          onClick={dismiss}
          className="fixed inset-0 z-[10000] bg-[#0b0b0b] text-white overflow-hidden select-none cursor-pointer flex items-center justify-center p-4 sm:p-8"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        >
          {/* Top-Left Layers Panel */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: expanding ? 0 : 1, x: 0 }}
            transition={{ duration: 0.35 }}
            className="hidden md:flex flex-col w-56 bg-[#141414]/95 border border-white/10 rounded-xl p-3.5 fixed top-6 left-6 shadow-2xl"
          >
            <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-white/50 pb-2.5 mb-2 border-b border-white/10 font-mono">
              <span>Layers</span>
              <span className="text-[#f57468]">
                {Math.min(activeLayerIndex, 4)}/4
              </span>
            </div>

            <div className="space-y-1.5">
              {LAYER_ITEMS.map((layer, idx) => {
                const done = activeLayerIndex > idx;
                return (
                  <div
                    key={layer}
                    className={`flex items-center justify-between text-xs px-2 py-1.5 rounded-md transition-colors ${
                      done ? "text-white bg-white/[0.04]" : "text-white/35"
                    }`}
                  >
                    <span className="font-mono text-[11px] truncate">{layer}</span>
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center transition-all ${
                        done
                          ? "bg-[#d82a21] text-white scale-100"
                          : "border border-white/20 scale-90"
                      }`}
                    >
                      {done && <Check size={10} strokeWidth={3} />}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Progress Track */}
            <div className="mt-3 h-1 w-full bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#d82a21] to-[#f57468]"
                initial={{ width: "0%" }}
                animate={{ width: `${(activeLayerIndex / 4) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>

          {/* Top-Center Design Toolbar */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: expanding ? 0 : 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 bg-[#141414]/95 border border-white/10 rounded-xl fixed top-6 left-1/2 -translate-x-1/2 shadow-2xl"
          >
            <span className="p-1.5 rounded-lg text-white/55">
              <MousePointer2 size={14} />
            </span>
            <span className="p-1.5 rounded-lg text-white/55">
              <Frame size={14} />
            </span>
            <span className="p-1.5 rounded-lg bg-[#d82a21] text-white">
              <PenTool size={14} />
            </span>
            <span className="p-1.5 rounded-lg text-white/55">
              <Type size={14} />
            </span>
          </motion.div>

          {/* Top-Right Present Pill */}
          <motion.button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              dismiss();
            }}
            animate={{
              scale: clickingPresent ? [1, 0.92, 1.06, 1] : 1,
              opacity: expanding ? 0 : 1,
            }}
            transition={{ duration: 0.3 }}
            className="fixed top-6 right-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#050505] text-xs font-semibold tracking-tight shadow-xl"
          >
            <Play size={11} className="fill-[#050505]" />
            <span>Present</span>
          </motion.button>

          {/* Animated Multiplayer Cursor tracing then clicking Present */}
          <motion.div
            initial={{ x: -90, y: 10, opacity: 0 }}
            animate={
              clickingPresent
                ? {
                    x: typeof window !== "undefined" ? window.innerWidth * 0.42 : 420,
                    y: typeof window !== "undefined" ? -window.innerHeight * 0.42 : -340,
                    opacity: expanding ? 0 : 1,
                  }
                : {
                    x: [-80, 10, 85, 115],
                    y: [22, -16, 18, -6],
                    opacity: 1,
                  }
            }
            transition={{
              duration: clickingPresent ? 0.48 : 1.75,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-none fixed z-30 flex items-start"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 3L20 11.5L12.5 14L10 21L4 3Z"
                fill="#d82a21"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <span className="ml-1 mt-3 px-2 py-0.5 rounded bg-[#d82a21] text-white text-[10px] font-semibold shadow-md">
              Me
            </span>
          </motion.div>

          {/* Center 1440 x 900 Design Canvas Frame */}
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{
              scale: expanding ? 1.48 : 1,
              opacity: expanding ? 0 : 1,
            }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[760px] aspect-[16/10] border border-[#d82a21] bg-[#080808]/95 flex flex-col items-center justify-center shadow-[0_0_80px_rgba(216,42,33,0.14)]"
          >
            {/* Dimension Pill */}
            <div className="absolute -top-7 left-0 flex items-center gap-2 text-[11px] font-mono text-[#f57468]">
              <span>Frame 01</span>
              <span className="text-white/30">&bull;</span>
              <span className="text-white/60">1440 &times; 900</span>
            </div>

            {/* White Resize Corner Handles */}
            <span className="absolute -top-1.5 -left-1.5 w-2.5 h-2.5 bg-white border border-[#d82a21]" />
            <span className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 bg-white border border-[#d82a21]" />
            <span className="absolute -bottom-1.5 -left-1.5 w-2.5 h-2.5 bg-white border border-[#d82a21]" />
            <span className="absolute -bottom-1.5 -right-1.5 w-2.5 h-2.5 bg-white border border-[#d82a21]" />

            {/* User's Real Logo + Pen Stroke Flourish + Signature */}
            <div className="relative flex flex-col items-center">
              <motion.img
                src="/images/logo.png"
                alt="Shihab Logo"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="h-12 sm:h-14 w-auto object-contain brightness-0 invert mb-3"
              />

              {/* Animated SVG Pen Flourish + Signature */}
              <div className="relative flex flex-col items-center">
                <motion.div
                  initial={{ clipPath: "inset(0 100% 0 0)" }}
                  animate={{ clipPath: "inset(0 0% 0 0)" }}
                  transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
                  className="px-6"
                >
                  <span className="font-signature text-6xl sm:text-7xl md:text-8xl text-white tracking-wide block leading-none">
                    shihab
                  </span>
                </motion.div>

                {/* Live Pen-Drawn Vector Underline */}
                <svg
                  viewBox="0 0 260 28"
                  className="w-48 sm:w-64 h-6 mt-1 overflow-visible"
                  fill="none"
                >
                  <motion.path
                    d="M8 18 C 65 4, 175 26, 252 10"
                    stroke="#d82a21"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {/* Anchor Handles */}
                  <motion.rect
                    x="4"
                    y="14"
                    width="7"
                    height="7"
                    fill="#ffffff"
                    stroke="#d82a21"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 1, 0.25] }}
                    transition={{ duration: 1.5 }}
                  />
                  <motion.circle
                    cx="130"
                    cy="14"
                    r="3.5"
                    fill="#d82a21"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 1, 0.25] }}
                    transition={{ duration: 1.5 }}
                  />
                  <motion.rect
                    x="248"
                    y="6"
                    width="7"
                    height="7"
                    fill="#ffffff"
                    stroke="#d82a21"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 1, 0.25] }}
                    transition={{ duration: 1.5 }}
                  />
                </svg>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.4 }}
                className="mt-4 text-[11px] font-mono uppercase tracking-[0.28em] text-white/55"
              >
                UX/UI Designer &bull; Portfolio
              </motion.p>
            </div>
          </motion.div>

          {/* Bottom Skip Hint */}
          <span className="fixed bottom-5 left-1/2 -translate-x-1/2 text-[11px] font-mono uppercase tracking-widest text-white/35">
            Click anywhere or press Esc to skip
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
