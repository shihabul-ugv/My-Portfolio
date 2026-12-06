"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  UserCircle,
  Briefcase,
  GraduationCap,
  Wrench,
  FolderKanban,
  ShieldCheck,
  ArrowUpRight,
  LogOut,
  Menu,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Profile & CV", href: "/admin/profile", icon: UserCircle },
  { label: "Projects", href: "/admin/projects", icon: FolderKanban },
  { label: "Experience", href: "/admin/experience", icon: Briefcase },
  { label: "Academic", href: "/admin/academic", icon: GraduationCap },
  { label: "Skills", href: "/admin/skills", icon: Wrench },
  { label: "Security", href: "/admin/security", icon: ShieldCheck },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname?.startsWith(href);
  };

  return (
    <>
      {/* Mobile Top Bar (fixed 64px height so drawer aligns flush below it) */}
      <div className="md:hidden sticky top-0 z-40 h-16 bg-[#0d0d0d]/95 backdrop-blur-xl border-b border-white/10 px-4 flex items-center justify-between">
        <Link href="/admin" className="flex items-center gap-3.5">
          <div className="relative inline-flex items-center">
            <img
              src="/images/logo.png"
              alt="Shihab"
              className="h-7 w-auto brightness-0 invert"
            />
            <span className="absolute -top-0.5 -right-2 w-1.5 h-1.5 rounded-full bg-[#2563eb] shadow-[0_0_8px_#2563eb]" />
          </div>
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-white/75 pl-1">
            Studio
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            target="_blank"
            className="px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-xs text-white/80 inline-flex items-center gap-1"
          >
            <span>Site</span>
            <ArrowUpRight size={12} />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="w-9 h-9 rounded-full bg-[#f0f0f0] text-[#050505] flex items-center justify-center cursor-pointer shrink-0"
            aria-label="Toggle Admin Menu"
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 z-40 bg-[#0d0d0d]/98 backdrop-blur-2xl border-b border-white/15 p-4 space-y-1.5 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? "bg-[#2563eb]/20 text-white border border-[#2563eb]/45"
                    : "text-white/65 hover:text-white hover:bg-white/[0.05]"
                }`}
              >
                <Icon
                  size={17}
                  className={active ? "text-[#60a5fa]" : "text-white/45"}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <form action="/api/auth/signout" method="POST" className="pt-2">
            <button
              type="submit"
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
            >
              <LogOut size={17} />
              <span>Sign Out</span>
            </button>
          </form>
        </div>
      )}

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden md:flex w-64 lg:w-[272px] shrink-0 bg-[#0c0c0c] border-r border-white/10 flex-col justify-between sticky top-0 h-screen overflow-y-auto z-30">
        <div>
          {/* Brand Header */}
          <div className="px-6 py-6 border-b border-white/10">
            <Link href="/admin" className="flex items-center gap-4 group">
              <div className="relative inline-flex items-center pr-1.5 shrink-0">
                <img
                  src="/images/logo.png"
                  alt="Shihab Logo"
                  className="h-9 w-auto object-contain brightness-0 invert transition-transform group-hover:scale-105"
                />
                <span className="absolute -top-0.5 right-0 w-2 h-2 rounded-full bg-[#2563eb] shadow-[0_0_8px_#2563eb]" />
              </div>
              <div className="min-w-0">
                <span className="text-sm font-semibold tracking-tight text-white block leading-snug">
                  SHIHAB Studio
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#60a5fa] block mt-0.5">
                  CMS Dashboard
                </span>
              </div>
            </Link>
          </div>

          {/* Nav Links */}
          <nav className="p-4 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? "bg-[#2563eb]/15 text-white border border-[#2563eb]/40 shadow-[0_4px_20px_rgba(37,99,235,0.12)]"
                      : "text-white/60 hover:text-white hover:bg-white/[0.04] border border-transparent"
                  }`}
                >
                  <Icon
                    size={18}
                    className={active ? "text-[#60a5fa]" : "text-white/45"}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions: View Live Portfolio + Sign Out */}
        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-medium text-white/80 hover:text-white hover:border-white/30 transition-all"
          >
            <span>View Live Portfolio</span>
            <ArrowUpRight size={14} className="text-[#60a5fa]" />
          </Link>

          <form action="/api/auth/signout" method="POST">
            <button
              type="submit"
              className="w-full flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/25 transition-all cursor-pointer"
            >
              <LogOut size={15} />
              <span>Sign Out</span>
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}
