"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useResumeModal } from "@/context/ResumeModalContext";
import { getInitialProfile } from "@/lib/initial-data";

export function Nav() {
  const pathname = usePathname();
  const { openResumeModal, prefetchResume } = useResumeModal();
  const [profileName, setProfileName] = useState(
    () => getInitialProfile()?.name || "SHIHAB"
  );
  const [logoUrl, setLogoUrl] = useState<string>(
    () => getInitialProfile()?.logoUrl || "/images/logo.png"
  );
  const [resumeUrl, setResumeUrl] = useState<string | null>(
    () => getInitialProfile()?.resumeUrl || "/uploads/Md_Shihabul_Islam_Resume.pdf"
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLightSurface, setIsLightSurface] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const openScrollY = useRef<number>(0);

  useEffect(() => {
    fetch(`/api/profile?t=${Date.now()}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data && data.name) setProfileName(data.name);
        if (data && data.logoUrl) setLogoUrl(data.logoUrl);
        if (data && data.resumeUrl) setResumeUrl(data.resumeUrl);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Detect whether fixed header sits over a light section ([data-header-theme="light"])
  useEffect(() => {
    if (pathname?.startsWith("/admin") || pathname?.startsWith("/login")) return;

    let rafId = 0;
    const checkSurface = () => {
      const probeY = 72;
      const lightSections = document.querySelectorAll(
        '[data-header-theme="light"]'
      );
      let overLight = false;
      lightSections.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          overLight = true;
        }
      });
      setIsLightSurface(overLight);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(checkSurface);

      if (menuOpen && Math.abs(window.scrollY - openScrollY.current) > 150) {
        setMenuOpen(false);
      }
    };

    checkSurface();
    const observer = new MutationObserver(() => {
      checkSurface();
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-header-theme"],
      subtree: true,
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", checkSurface, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", checkSurface);
    };
  }, [pathname, menuOpen]);

  // Close drawer on Esc or outside click
  useEffect(() => {
    if (!menuOpen) return;
    openScrollY.current = window.scrollY;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  if (pathname?.startsWith("/admin") || pathname?.startsWith("/login")) {
    return null;
  }

  const navLinks = [
    { label: "About", href: "/#about" },
    { label: "Work", href: "/#work" },
    { label: "Services", href: "/#services" },
    { label: "Process", href: "/#process" },
    { label: "Experience", href: "/#experience" },
    { label: "All Projects", href: "/projects" },
    { label: "Contact", href: "/#contact" },
  ];

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (window.location.hash) {
        window.history.pushState(null, "", "/");
      }
    }
  };

  const handleLinkClick = (
    href: string,
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    setMenuOpen(false);
    if (pathname === "/" && href.startsWith("/#")) {
      const targetId = href.slice(2);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const brandWord = (profileName || "SHIHAB").toUpperCase().replace(/\.$/, "");

  return (
    <header className="fixed top-5 left-5 right-5 md:top-10 md:left-12 md:right-12 z-50 pointer-events-none flex items-start justify-between">
      {/* Left: User's Real Logo (/images/logo.png) with Adaptive Contrast */}
      <Link
        href="/"
        onClick={handleLogoClick}
        className="pointer-events-auto group flex flex-col items-center gap-1.5 select-none transition-transform duration-300 hover:scale-105"
        aria-label={`${brandWord} Home`}
      >
        <div className="relative flex items-center justify-center">
          <img
            src={logoUrl || "/images/logo.png"}
            alt={brandWord}
            className={`h-9 sm:h-10 md:h-12 w-auto object-contain transition-all duration-300 ${
              isLightSurface ? "brightness-0" : "brightness-0 invert"
            }`}
          />
          <span className="absolute -top-0.5 -right-2 w-2 h-2 rounded-full bg-[#d82a21] shadow-[0_0_8px_#d82a21]" />
        </div>
        <span
          className={`text-[9px] md:text-[10px] font-bold tracking-[0.34em] transition-colors duration-300 ${
            isLightSurface ? "text-[#050505]" : "text-white/90"
          }`}
        >
          {brandWord}
        </span>
      </Link>

      {/* Right: Adaptive Circular Menu Button & Morphing Frosted Drawer */}
      <div ref={navRef} className="pointer-events-auto relative">
        <AnimatePresence mode="wait">
          {!menuOpen ? (
            <motion.button
              key="menu-btn"
              type="button"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => {
                setMenuOpen(true);
                prefetchResume();
              }}
              aria-label="Open Navigation Menu"
              className={`w-12 h-12 md:w-[60px] md:h-[60px] rounded-full flex flex-col items-center justify-center gap-[5px] shadow-xl cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 ${
                isLightSurface
                  ? "bg-[#050505] text-[#f0f0f0]"
                  : "bg-[#f0f0f0] text-[#050505]"
              }`}
            >
              <span
                className={`w-5 md:w-6 h-[2.5px] rounded-full transition-colors ${
                  isLightSurface ? "bg-[#f0f0f0]" : "bg-[#050505]"
                }`}
              />
              <span
                className={`w-5 md:w-6 h-[2.5px] rounded-full transition-colors ${
                  isLightSurface ? "bg-[#f0f0f0]" : "bg-[#050505]"
                }`}
              />
            </motion.button>
          ) : (
            <motion.nav
              key="menu-drawer"
              initial={{ opacity: 0, scale: 0.88, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top right" }}
              className="w-[290px] sm:w-[320px] rounded-[28px] bg-[#0a0a0a]/82 backdrop-blur-2xl border border-white/15 p-6 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.65)] text-white"
            >
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-white/10">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-white/45">
                  Menu
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close Menu"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <ul className="space-y-1.5">
                {navLinks.map((item, idx) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.25 }}
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => handleLinkClick(item.href, e)}
                      className="group inline-flex flex-col py-1 text-[28px] sm:text-[32px] font-medium leading-[1.25] tracking-tight text-white hover:text-[#e2261e] transition-colors"
                    >
                      <span>{item.label}</span>
                      <span className="h-[2px] w-0 bg-[#e2261e] transition-all duration-300 group-hover:w-full" />
                    </Link>
                  </motion.li>
                ))}

                {resumeUrl && (
                  <motion.li
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * navLinks.length, duration: 0.25 }}
                    className="pt-2 mt-2 border-t border-white/10"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        openResumeModal();
                      }}
                      onMouseEnter={prefetchResume}
                      className="group inline-flex flex-col text-left py-1 text-[28px] sm:text-[32px] font-medium leading-[1.25] tracking-tight text-[#f57468] hover:text-[#e2261e] transition-colors cursor-pointer"
                    >
                      <span>Resume ↗</span>
                      <span className="h-[2px] w-0 bg-[#e2261e] transition-all duration-300 group-hover:w-full" />
                    </button>
                  </motion.li>
                )}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
