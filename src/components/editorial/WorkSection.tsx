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

function StaggeredWorkCard({
  project,
  index,
}: {
  project: any;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, amount: "some" });
  const [hovered, setHovered] = useState(false);
  const isRight = index % 2 !== 0;

  // 1. Differential scroll parallax across alternating left/right cards + gentle interior scrub
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });
  // Left & right columns travel at subtly different vertical speeds on scroll
  const cardParallaxY = useTransform(
    smoothProgress,
    [0, 1],
    isRight ? [56, -56] : [24, -24]
  );
  // Subtle internal image shift without cropping horizontal Behance typography
  const imageShiftY = useTransform(smoothProgress, [0, 1], ["-3%", "3%"]);

  // 2. Smooth damped cursor tracking for .case-btn (0.5s quickTo feel, zero React re-renders)
  const pointerX = useMotionValue(360);
  const pointerY = useMotionValue(220);
  const followX = useSpring(pointerX, { stiffness: 180, damping: 24, mass: 0.4 });
  const followY = useSpring(pointerY, { stiffness: 180, damping: 24, mass: 0.4 });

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
    <motion.div
      ref={cardRef}
      style={{ y: cardParallaxY }}
      className={`w-full md:w-[66%] lg:w-[55%] will-change-transform ${
        isRight ? "md:ml-auto" : "md:mr-auto"
      }`}
    >
      {/* Top-down polygon curtain reveal on scroll entry */}
      <motion.div
        initial={{
          clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
          opacity: 0.85,
        }}
        animate={
          inView
            ? {
                clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                opacity: 1,
              }
            : undefined
        }
        transition={{ duration: 1, ease: SLIDE_EASE }}
      >
        <Link
          href={`/projects/${project.slug}`}
          data-hide-me-cursor="true"
          onMouseEnter={handleMouseEnter}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHovered(false)}
          className="group relative block aspect-[808/632] w-full overflow-hidden bg-[#121212] cursor-pointer rounded-sm"
        >
          {project.thumbnail ? (
            <motion.div
              style={{ y: imageShiftY }}
              className="relative w-full h-[108%] -top-[4%] will-change-transform"
            >
              <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                unoptimized={project.thumbnail.startsWith("data:")}
                sizes="(max-width: 768px) 100vw, 56vw"
                className="object-cover object-center transition-transform duration-[600ms] ease-[cubic-bezier(0.44,0,0.56,1)] group-hover:scale-[1.04]"
              />
            </motion.div>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white/25 text-5xl font-semibold">
              {project.title?.charAt(0)}
            </div>
          )}

          {/* Mouse-following Frosted Glass Pill (.case-follow -> .case-btn) */}
          <motion.span
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute top-0 left-0 z-10"
            style={{ x: followX, y: followY }}
          >
            <span
              className="flex items-center justify-center gap-2.5 h-[52px] px-[22px] rounded-full text-[16px] font-medium leading-[1.2] tracking-[-0.03em] text-white whitespace-nowrap transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]"
              style={{
                opacity: hovered ? 1 : 0,
                transform: hovered
                  ? "translate(-50%, -50%) scale(1)"
                  : "translate(-50%, -50%) scale(0.5)",
                backgroundColor: "rgba(5, 5, 5, 0.28)",
                backdropFilter: "blur(14px) saturate(160%)",
                WebkitBackdropFilter: "blur(14px) saturate(160%)",
                border: "1px solid rgba(255, 255, 255, 0.35)",
                boxShadow:
                  "inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 8px 24px rgba(0, 0, 0, 0.18)",
              }}
            >
              <ArrowUpRight size={15} strokeWidth={2.2} />
              <span>View Case Study</span>
            </span>
          </motion.span>

          {/* Mobile Frosted Pill */}
          <span
            className="md:hidden absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-white"
            style={{
              backgroundColor: "rgba(5, 5, 5, 0.38)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.32)",
            }}
          >
            <ArrowUpRight size={13} />
            <span>View Case Study</span>
          </span>
        </Link>

        {/* Clean Centered Title Below Card (matching .work-card h3 32px) */}
        <div className="mt-7 sm:mt-8 text-center px-3">
          <Link
            href={`/projects/${project.slug}`}
            className="group/title inline-block max-w-[92%]"
          >
            <h3 className="text-[22px] sm:text-[28px] lg:text-[32px] font-normal leading-[1.2] tracking-[-0.015em] text-white group-hover/title:text-[#60a5fa] transition-colors">
              {project.title}
            </h3>
          </Link>
          {(project.role || project.timeline) && (
            <p className="mt-2 text-xs sm:text-sm text-white/45">
              {project.role}
              {project.role && project.timeline ? " • " : ""}
              {project.timeline}
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function WorkSection({ projects }: WorkSectionProps) {
  const headingWrapperRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingWrapperRef, {
    once: true,
    amount: "some",
  });

  return (
    <section
      id="work"
      className="relative bg-[#050505] text-white py-24 sm:py-28 md:py-32 scroll-mt-10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Right-Aligned Editorial Section Heading with Reliable Ref-Based Slide-Lines Reveal */}
        <div
          ref={headingWrapperRef}
          className="mb-16 sm:mb-24 md:text-right max-w-[960px] md:ml-auto"
        >
          <h2 className="text-[36px] sm:text-[54px] lg:text-[72px] font-semibold leading-[1.2] tracking-[-0.02em] flex flex-col md:items-end">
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
              transition={{ duration: 1, ease: SLIDE_EASE }}
              className="block text-white"
            >
              A closer look at my work.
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
              transition={{ duration: 1, delay: 0.2, ease: SLIDE_EASE }}
              className="block text-white/60 w-full"
            >
              The problems, ideas and decisions behind each project.
            </motion.span>
          </h2>
        </div>

        {/* Staggered Vertical Feed (gap 70px matching atiasilvia .work-list) */}
        <div className="flex flex-col gap-16 sm:gap-20 md:gap-[70px]">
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
