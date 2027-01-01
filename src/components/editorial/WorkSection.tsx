"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface WorkSectionProps {
  projects: any[];
}

const SLIDE_EASE = [0.86, 0, 0.07, 1] as const;

/**
 * Shared 808x632 Behance cover container with damped mouse-following frosted pill
 * and zero vertical typography cropping.
 */
function WorkCoverFrame({
  project,
  sizes,
}: {
  project: any;
  sizes: string;
}) {
  const [hovered, setHovered] = useState(false);
  const pointerX = useMotionValue(320);
  const pointerY = useMotionValue(200);
  const followX = useSpring(pointerX, { stiffness: 190, damping: 24, mass: 0.4 });
  const followY = useSpring(pointerY, { stiffness: 190, damping: 24, mass: 0.4 });

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointerX.jump(x);
    pointerY.jump(y);
    followX.jump(x);
    followY.jump(y);
    setHovered(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set(e.clientX - rect.left);
    pointerY.set(e.clientY - rect.top);
  };

  return (
    <Link
      href={`/projects/${project.slug}`}
      data-hide-me-cursor="true"
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHovered(false)}
      className="group relative block aspect-[808/632] w-full overflow-hidden rounded-xl bg-[#0a0a0a] border border-white/10 group-hover/card:border-[#2563eb]/45 transition-colors cursor-pointer"
    >
      {project.thumbnail ? (
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          unoptimized={
            project.thumbnail.startsWith("data:") ||
            project.thumbnail.startsWith("/api/")
          }
          sizes={sizes}
          className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-white/25 text-5xl font-semibold">
          {project.title?.charAt(0)}
        </div>
      )}

      {/* Desktop Mouse-Following Frosted Glass Pill */}
      <motion.span
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute top-0 left-0 z-10"
        style={{ x: followX, y: followY }}
      >
        <span
          className="flex items-center justify-center gap-2 h-[48px] px-5 rounded-full text-[15px] font-medium leading-[1.2] tracking-[-0.02em] text-white whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            opacity: hovered ? 1 : 0,
            transform: hovered
              ? "translate(-50%, -50%) scale(1)"
              : "translate(-50%, -50%) scale(0.55)",
            backgroundColor: "rgba(5, 5, 5, 0.34)",
            backdropFilter: "blur(14px) saturate(160%)",
            WebkitBackdropFilter: "blur(14px) saturate(160%)",
            border: "1px solid rgba(255, 255, 255, 0.36)",
            boxShadow:
              "inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 8px 24px rgba(0, 0, 0, 0.28)",
          }}
        >
          <ArrowUpRight size={15} strokeWidth={2.2} />
          <span>View Case Study</span>
        </span>
      </motion.span>

      {/* Mobile Compact Action Pill */}
      <span
        className="md:hidden absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-white"
        style={{
          backgroundColor: "rgba(5, 5, 5, 0.48)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255, 255, 255, 0.28)",
        }}
      >
        <ArrowUpRight size={13} />
        <span>Case Study</span>
      </span>
    </Link>
  );
}

/**
 * Full-width editorial split showcase card (brackets top #01 and bottom #06).
 */
function SpotlightProjectCard({
  project,
  index,
  imagePosition = "left",
  badgeLabel,
}: {
  project: any;
  index: number;
  imagePosition?: "left" | "right";
  badgeLabel: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, amount: "some" });
  const numLabel = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      ref={cardRef}
      initial={{
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        opacity: 0.7,
        y: 28,
      }}
      animate={
        inView
          ? {
              clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
              opacity: 1,
              y: 0,
            }
          : undefined
      }
      transition={{ duration: 0.7, ease: SLIDE_EASE }}
      className="group/card relative rounded-[24px] sm:rounded-[28px] bg-[#0e0e0e] border border-white/[0.11] hover:border-[#2563eb]/50 transition-colors p-4 sm:p-6 lg:p-8 overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.55)]"
    >
      {/* Subtle Cobalt Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 w-[440px] h-[240px] rounded-full opacity-0 group-hover/card:opacity-100 transition-opacity duration-700"
        style={{
          background:
            "radial-gradient(circle, rgba(37, 99, 235, 0.22) 0%, rgba(5, 5, 5, 0) 70%)",
          filter: "blur(32px)",
        }}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
        <div
          className={`lg:col-span-7 ${
            imagePosition === "right" ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <WorkCoverFrame
            project={project}
            sizes="(max-width: 1024px) 100vw, 56vw"
          />
        </div>

        <div
          className={`lg:col-span-5 flex flex-col justify-between space-y-5 px-1 sm:px-2 ${
            imagePosition === "right" ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563eb]/15 border border-[#2563eb]/35 text-[11px] font-mono uppercase tracking-[0.18em] text-[#60a5fa]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb]" />
              {numLabel} &bull; {badgeLabel}
            </span>
            {project.timeline && (
              <span className="text-xs font-mono text-white/45">
                {project.timeline}
              </span>
            )}
          </div>

          <div className="space-y-3">
            <Link href={`/projects/${project.slug}`} className="block">
              <h3 className="text-[24px] sm:text-[30px] lg:text-[34px] font-semibold tracking-[-0.02em] leading-[1.18] text-white group-hover/card:text-[#60a5fa] transition-colors">
                {project.title}
              </h3>
            </Link>

            {project.description && (
              <p className="text-sm sm:text-[15.5px] leading-[1.65] text-white/60 line-clamp-3">
                {project.description}
              </p>
            )}
          </div>

          <div className="pt-2 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            {project.role && (
              <span className="text-xs font-mono text-white/50 leading-relaxed">
                {project.role}
              </span>
            )}

            <Link
              href={`/projects/${project.slug}`}
              className="editorial-pill-btn !py-3 !px-5 !text-sm"
            >
              <ArrowUpRight size={15} className="pill-arrow" />
              <span className="pill-label">Read Case Study</span>
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Asymmetric 2-column Bento project card with gentle right-column parallax.
 */
function BentoProjectCard({
  project,
  index,
  gridIndex,
}: {
  project: any;
  index: number;
  gridIndex: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, amount: "some" });
  const isRightCol = gridIndex % 2 !== 0;
  const numLabel = String(index + 1).padStart(2, "0");

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });
  const cardParallaxY = useTransform(
    smoothProgress,
    [0, 1],
    isRightCol ? [24, -24] : [8, -8]
  );

  return (
    <motion.div
      ref={cardRef}
      style={{ y: cardParallaxY }}
      className={`will-change-transform ${isRightCol ? "md:mt-14" : ""}`}
    >
      <motion.article
        initial={{
          clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
          opacity: 0.75,
        }}
        animate={
          inView
            ? {
                clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                opacity: 1,
              }
            : undefined
        }
        transition={{ duration: 0.85, ease: SLIDE_EASE }}
        className="group/card rounded-[22px] bg-[#0e0e0e] border border-white/[0.1] hover:border-[#2563eb]/50 transition-all p-4 sm:p-5 space-y-5 shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
      >
        <WorkCoverFrame
          project={project}
          sizes="(max-width: 768px) 100vw, 45vw"
        />

        <div className="px-1 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs font-mono">
            <span className="text-[#60a5fa] tracking-widest">
              {numLabel} / CASE STUDY
            </span>
            {project.timeline && (
              <span className="text-white/40 truncate">{project.timeline}</span>
            )}
          </div>

          <Link href={`/projects/${project.slug}`} className="block">
            <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.015em] leading-[1.25] text-white group-hover/card:text-[#60a5fa] transition-colors">
              {project.title}
            </h3>
          </Link>

          {project.description && (
            <p className="text-sm text-white/55 leading-relaxed line-clamp-2">
              {project.description}
            </p>
          )}

          <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-3">
            <span className="text-xs text-white/45 truncate">
              {project.role || "UX/UI Designer"}
            </span>
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-white/80 group-hover/card:text-[#60a5fa] shrink-0 transition-colors"
            >
              <span>Open</span>
              <ArrowUpRight
                size={13}
                className="transition-transform group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function WorkSection({ projects }: WorkSectionProps) {
  const headingWrapperRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingWrapperRef, {
    once: true,
    amount: "some",
  });

  const safeProjects = Array.isArray(projects) ? projects : [];
  const leadProject = safeProjects[0];
  const hasMirroredClosing = safeProjects.length >= 6;
  const gridProjects = hasMirroredClosing
    ? safeProjects.slice(1, safeProjects.length - 1)
    : safeProjects.slice(1);
  const closingProject = hasMirroredClosing
    ? safeProjects[safeProjects.length - 1]
    : null;

  return (
    <section
      id="work"
      className="relative bg-[#050505] text-white py-24 sm:py-28 md:py-32 scroll-mt-10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div
          ref={headingWrapperRef}
          className="mb-14 sm:mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/[0.08] pb-10"
        >
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#60a5fa]">
              <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
              <span>Selected Case Studies ({String(safeProjects.length).padStart(2, "0")})</span>
            </div>

            <h2 className="text-[36px] sm:text-[54px] lg:text-[68px] font-semibold leading-[1.12] tracking-[-0.025em]">
              <motion.span
                initial={{
                  y: "60%",
                  opacity: 0,
                  clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
                }}
                animate={
                  headingInView
                    ? {
                        y: "0%",
                        opacity: 1,
                        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                      }
                    : undefined
                }
                transition={{ duration: 0.95, ease: SLIDE_EASE }}
                className="block text-white"
              >
                Selected Work.
              </motion.span>
              <motion.span
                initial={{
                  y: "60%",
                  opacity: 0,
                  clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
                }}
                animate={
                  headingInView
                    ? {
                        y: "0%",
                        opacity: 1,
                        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                      }
                    : undefined
                }
                transition={{ duration: 0.95, delay: 0.16, ease: SLIDE_EASE }}
                className="block font-editorial italic font-semibold text-white/55"
              >
                Problems solved with craft.
              </motion.span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-white/55 max-w-md leading-relaxed">
            Real products, enterprise systems, and mobile experiences — ordered by
            impact from discovery research to shipped Figma specs.
          </p>
        </div>

        {/* 1 + Staggered 2x2 Bento + Mirrored Closing Showcase */}
        <div className="space-y-10 sm:space-y-12">
          {leadProject && (
            <SpotlightProjectCard
              project={leadProject}
              index={0}
              imagePosition="left"
              badgeLabel="Flagship Release"
            />
          )}

          {gridProjects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-start">
              {gridProjects.map((project, gridIdx) => (
                <BentoProjectCard
                  key={project.id || project.slug}
                  project={project}
                  index={gridIdx + 1}
                  gridIndex={gridIdx}
                />
              ))}
            </div>
          )}

          {closingProject && (
            <div className="md:pt-8">
              <SpotlightProjectCard
                project={closingProject}
                index={safeProjects.length - 1}
                imagePosition="right"
                badgeLabel="Featured Story"
              />
            </div>
          )}
        </div>

        {/* Explore Archive Button */}
        <div className="mt-16 sm:mt-20 flex justify-center">
          <Link href="/projects" className="editorial-pill-btn">
            <ArrowUpRight size={17} className="pill-arrow" />
            <span className="pill-label">Explore All Projects</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
