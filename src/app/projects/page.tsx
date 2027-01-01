"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getInitialProjects, getInitialProfile } from "@/lib/initial-data";
import { FooterCta } from "@/components/editorial/FooterCta";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>(() => {
    return getInitialProjects().filter(
      (p: any) =>
        p.published &&
        p.slug !== "smartpark-ai-parking-management" &&
        p.slug !== "lovekonnection-dating-app"
    );
  });
  const [profile, setProfile] = useState<any>(() => getInitialProfile() || {});
  const [loading, setLoading] = useState(() => projects.length === 0);

  useEffect(() => {
    const t = Date.now();
    fetch(`/api/projects?published=true&summary=1&t=${t}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const initial = getInitialProjects().filter(
            (p: any) =>
              p.published &&
              p.slug !== "smartpark-ai-parking-management" &&
              p.slug !== "lovekonnection-dating-app"
          );
          const dbSlugs = new Set(data.map((p: any) => p.slug));
          const missingInitial = initial.filter((p) => !dbSlugs.has(p.slug));
          const merged = [...missingInitial, ...data]
            .filter(
              (p) =>
                p.slug !== "smartpark-ai-parking-management" &&
                p.slug !== "lovekonnection-dating-app"
            )
            .sort((a: any, b: any) => (a.order ?? 0) - (b.order ?? 0));
          setProjects(merged);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));

    fetch(`/api/profile?t=${t}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data === "object" && !("error" in data)) {
          setProfile(data);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <main className="flex-1 relative bg-[#050505] text-white overflow-hidden">
      {/* Top Crimson-Wine Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[440px]"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 50% 0%, rgba(37, 99, 235,0.42) 0%, rgba(15, 37, 110,0.35) 45%, rgba(5,5,5,0) 85%)",
        }}
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-36 pb-20">
        {/* Back Link */}
        <div className="mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/60 hover:text-white transition-colors"
          >
            <ArrowLeft size={15} />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Header */}
        <div className="mb-16 sm:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#60a5fa] mb-3">
              Case Study Archive
            </p>
            <h1 className="text-[44px] sm:text-[64px] lg:text-[78px] font-semibold tracking-[-0.025em] leading-[1.08]">
              Selected{" "}
              <span className="font-editorial italic font-semibold text-white/75">
                work.
              </span>
            </h1>
          </motion.div>

          <div className="max-w-md space-y-3">
            <p className="text-base sm:text-lg text-white/65 leading-relaxed">
              A complete collection of shipped products, design systems, web
              experiences, and UX research case studies.
            </p>
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/12 text-xs font-mono text-white/75">
              {projects.length} Published Projects
            </span>
          </div>
        </div>

        {/* Editorial 2-Column Staggered Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`space-y-4 animate-pulse ${i % 2 !== 0 ? "" : "md:mt-16"}`}
              >
                <div className="aspect-[16/10] rounded-2xl bg-white/[0.06]" />
                <div className="h-6 w-2/3 bg-white/[0.06] rounded" />
              </div>
            ))}
          </div>
        ) : projects.length === 0 ? (
          <p className="py-24 text-center text-white/50 text-lg">
            No projects published yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-16 gap-y-16 sm:gap-y-24">
            {projects.map((project, index) => (
              <motion.div
                key={project.id || project.slug}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.06 }}
                className={index % 2 !== 0 ? "md:mt-16" : ""}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[808/632] w-full rounded-2xl overflow-hidden bg-[#121212] border border-white/10">
                    {project.thumbnail ? (
                      <Image
                        src={project.thumbnail}
                        alt={project.title}
                        fill
                        unoptimized={
                          project.thumbnail.startsWith("data:") ||
                          project.thumbnail.startsWith("/api/")
                        }
                        sizes="(max-width: 768px) 100vw, 48vw"
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/25 text-5xl">
                        {project.title?.charAt(0)}
                      </div>
                    )}

                    <div className="absolute inset-0 bg-black/15 group-hover:bg-black/35 transition-colors" />

                    {/* Frosted Pill Hover */}
                    <div
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-white"
                      style={{
                        backgroundColor: "rgba(5, 5, 5, 0.45)",
                        backdropFilter: "blur(14px)",
                        border: "1px solid rgba(255, 255, 255, 0.35)",
                      }}
                    >
                      <ArrowUpRight size={14} />
                      <span>View Case Study</span>
                    </div>
                  </div>

                  <div className="mt-5 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#60a5fa]">
                      <span>UX/UI Case Study</span>
                      {project.timeline && (
                        <>
                          <span className="text-white/30">&bull;</span>
                          <span className="text-white/50">{project.timeline}</span>
                        </>
                      )}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-white group-hover:text-[#60a5fa] transition-colors">
                      {project.title}
                    </h2>
                    {project.description && (
                      <p className="text-sm text-white/55 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <FooterCta profile={profile} />
    </main>
  );
}
