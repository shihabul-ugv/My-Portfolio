"use client";

import { useEffect, useState } from "react";
import {
  X,
  ArrowDownToLine,
  ExternalLink,
  FileText,
  Loader2,
} from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [version, setVersion] = useState<number>(() => Date.now());

  useEffect(() => {
    if (isOpen) {
      setVersion(Date.now());
      setIsLoaded(false);
    }
  }, [isOpen]);

  // Handle ESC key press and scroll locking when open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const viewUrl = `/api/resume/view?t=${version}`;
  const downloadUrl = `/api/resume/download?t=${version}`;

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center p-3 sm:p-6 md:p-8 transition-all duration-300 ${
        isOpen
          ? "z-[100] opacity-100 pointer-events-auto visible"
          : "-z-50 opacity-0 pointer-events-none invisible"
      }`}
      aria-hidden={!isOpen}
    >
      {/* Frosted Dark Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-[#050505]/85 backdrop-blur-xl cursor-pointer transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      />

      {/* Editorial Dark Modal Window */}
      <div
        className={`relative w-full max-w-5xl h-[92vh] max-h-[920px] rounded-[24px] sm:rounded-[28px] bg-[#0d0d0d] border border-white/15 shadow-[0_32px_100px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden z-10 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen
            ? "scale-100 translate-y-0 opacity-100"
            : "scale-95 translate-y-4 opacity-0"
        }`}
      >
        {/* Top Crimson Ambient Glow + Command Bar */}
        <div className="relative px-4 sm:px-7 py-4 bg-[#141414]/95 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 select-none overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 left-0 w-72 h-28 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(37, 99, 235,0.35) 0%, rgba(20,20,20,0) 75%)",
              filter: "blur(18px)",
            }}
          />

          {/* Document Meta Info */}
          <div className="relative z-10 flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#2563eb]/15 border border-[#2563eb]/40 text-[#60a5fa] flex items-center justify-center shrink-0">
              <FileText size={18} strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2.5">
                <h3 className="text-sm sm:text-base font-semibold tracking-tight text-white truncate">
                  Curriculum Vitae
                </h3>
                <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[10px] font-mono uppercase tracking-wider text-[#60a5fa]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb]" />
                  PDF &bull; Live
                </span>
              </div>
              <p className="text-xs text-white/55 truncate mt-0.5">
                Md. Shihabul Islam &bull; UX/UI Designer
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="relative z-10 flex items-center gap-2 sm:gap-3 ml-auto">
            {/* Open Fullscreen / New Tab */}
            <a
              href={viewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/20 text-xs font-medium text-white/85 hover:text-white hover:border-white/50 hover:bg-white/[0.06] transition-all"
              title="Open PDF directly in a new browser tab"
            >
              <ExternalLink size={13} />
              <span>Fullscreen</span>
            </a>

            {/* Download PDF Pill */}
            <a
              href={downloadUrl}
              download="Md_Shihabul_Islam_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#050505] text-xs font-semibold tracking-tight hover:bg-[#f0f0f0] hover:shadow-[0_8px_24px_rgba(37, 99, 235,0.28)] transition-all"
              title="Save PDF file to your device"
            >
              <ArrowDownToLine size={14} strokeWidth={2.2} />
              <span>Download PDF</span>
            </a>

            {/* Circular Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#1c1c1c] border border-white/15 text-white/80 hover:bg-[#2563eb] hover:border-[#2563eb] hover:text-white transition-all inline-flex items-center justify-center cursor-pointer"
              title="Press ESC to close"
            >
              <X size={17} strokeWidth={2.2} />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer Stage */}
        <div className="relative flex-1 w-full bg-[#070707] overflow-hidden flex items-center justify-center">
          {/* Loading Indicator */}
          {!isLoaded && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#070707] text-white gap-3 select-none pointer-events-none transition-opacity duration-300">
              <Loader2 size={32} className="text-[#2563eb] animate-spin" />
              <span className="text-xs font-mono tracking-[0.2em] text-white/45 uppercase">
                Loading Resume...
              </span>
            </div>
          )}

          {/* PDF iFrame with dynamic cache-busting timestamp */}
          {isOpen && (
            <iframe
              key={version}
              src={`${viewUrl}#toolbar=1&navpanes=0&scrollbar=1&view=FitH`}
              title="Md Shihabul Islam Resume"
              className="w-full h-full border-0 bg-[#181818]"
              onLoad={() => setIsLoaded(true)}
            />
          )}
        </div>

        {/* Bottom Status Ribbon */}
        <div className="px-4 sm:px-7 py-2.5 bg-[#121212] border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/45">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
            <span>Verified Resume &bull; UX/UI Designer &bull; 2026</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-block">
              Press ESC or click outside to close
            </span>
            <a
              href={viewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#60a5fa] hover:text-white sm:hidden underline"
            >
              Open in Tab &rarr;
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
