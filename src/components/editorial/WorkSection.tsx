"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface WorkSectionProps {
  projects: any[];
}

function StaggeredWorkCard({
  project,
  index,
}: {
  project: any;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const isRight = index % 2 !== 0;

  // Gentle scroll-scrub parallax without slicing cover typography
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const shiftY = useTransform(scrollYProgress, [0, 1], ["-2%", "2%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0.92, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`w-full md:w-[66%] lg:w-[54%] ${
        isRight ? "md:ml-auto" : "md:mr-auto"
      }`}
    >
      <Link
        href={`/projects/${project.slug}`}
        data-hide-me-cursor="true"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative block aspect-[808/632] w-full rounded-2xl overflow-hidden bg-[#121212] border border-white/10"
      >
        {project.thumbnail ? (
          <motion.div
            style={{ y: shiftY }}
            className="relative w-full h-[104%] -top-[2%] will-change-transform"
          >
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              unoptimized={project.thumbnail.startsWith("data:")}
              sizes="(max-width: 768px) 100vw, 56vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/25 text-5xl font-semibold">
            {project.title?.charAt(0)}
          </div>
        )}

        {/* Subtle Dark Vignette */}
        <div className="absolute inset-0 bg-black/15 group-hover:bg-black/30 transition-colors duration-500" />

        {/* Frosted Glass Mouse-Following Pill (Desktop) */}
        <div
          className={`hidden md:flex pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white whitespace-nowrap transition-opacity duration-200 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
          style={{
            left: cursorPos.x,
            top: cursorPos.y,
            backgroundColor: "rgba(5, 5, 5, 0.36)",
            backdropFilter: "blur(14px) saturate(160%)",
            WebkitBackdropFilter: "blur(14px) saturate(160%)",
            border: "1px solid rgba(255, 255, 255, 0.35)",
          }}
        >
          <ArrowUpRight size={15} />
          <span>View Case Study</span>
        </div>

        {/* Mobile Always-Visible Frosted Badge */}
        <div
          className="md:hidden absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-white"
          style={{
            backgroundColor: "rgba(5, 5, 5, 0.45)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
          }}
        >
          <ArrowUpRight size={13} />
          <span>Case Study</span>
        </div>
      </Link>

      {/* Clean Centered Caption Below Card */}
      <div className="mt-5 text-center px-2">
        <Link href={`/projects/${project.slug}`} className="group/title inline-block">
          <h3 className="text-[22px] sm:text-[28px] lg:text-[32px] font-normal leading-[1.25] tracking-[-0.015em] text-white group-hover/title:text-[#60a5fa] transition-colors">
            {project.title}
          </h3>
        </Link>
        {(project.role || project.timeline) && (
          <p className="mt-1.5 text-xs sm:text-sm text-white/45">
            {project.role}
            {project.role && project.timeline ? " • " : ""}
            {project.timeline}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export function WorkSection({ projects }: WorkSectionProps) {
  return (
    <section
      id="work"
      className="relative bg-[#050505] text-white py-20 sm:py-28 md:py-36 scroll-mt-10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Right-Aligned Editorial Section Heading */}
        <motion.div
          initial={{ opacity: 0.92, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="mb-16 sm:mb-24 md:text-right max-w-4xl md:ml-auto"
        >
          <h2 className="text-[36px] sm:text-[54px] lg:text-[72px] font-semibold leading-[1.15] tracking-[-0.02em]">
            <span className="block text-white">A closer look at my work.</span>
            <span className="block text-white/45">
              The problems, ideas and decisions behind each project.
            </span>
          </h2>
        </motion.div>

        {/* Staggered Vertical Feed */}
        <div className="flex flex-col gap-20 sm:gap-28 md:gap-32">
          {projects.map((project, index) => (
            <StaggeredWorkCard
              key={project.id || project.slug}
              project={project}
              index={index}
            />
          ))}
        </div>

        {/* All Projects Button */}
        <div className="mt-20 sm:mt-24 flex justify-center">
          <Link href="/projects" className="editorial-pill-btn">
            <ArrowUpRight size={17} className="pill-arrow" />
            <span className="pill-label">Explore All Projects</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
