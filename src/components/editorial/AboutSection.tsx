"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useResumeModal } from "@/context/ResumeModalContext";

interface AboutSectionProps {
  profile: {
    name?: string;
    shortBio?: string;
    aboutText?: string;
    resumeUrl?: string;
  };
}

export function AboutSection({ profile }: AboutSectionProps) {
  const { openResumeModal, prefetchResume } = useResumeModal();

  return (
    <section
      id="about"
      className="relative bg-[#050505] text-white py-24 sm:py-32 md:py-40 scroll-mt-10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Staggered 2-line Heading */}
        <motion.div
          initial={{ opacity: 0.9, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 sm:mb-20"
        >
          <h2 className="text-[36px] sm:text-[56px] lg:text-[72px] font-semibold leading-[1.15] tracking-[-0.02em]">
            <span className="block md:pl-36 text-white">
              Curious about users.
            </span>
            <span className="block text-white/45">
              Intentional about design.
            </span>
          </h2>
        </motion.div>

        {/* 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Bio Copy + Resume CTA */}
          <motion.div
            initial={{ opacity: 0.9, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-8"
          >
            <p className="text-[22px] sm:text-[26px] md:text-[28px] font-medium leading-[1.42] tracking-[-0.015em] text-white">
              <span className="text-white/45">About me. </span>
              {profile?.shortBio?.trim() ||
                "I'm Shihab, a UX/UI Designer based in Bangladesh. I enjoy turning complex problems into clear, approachable digital experiences."}{" "}
              <span className="text-white/55">
                {profile?.aboutText?.trim() ||
                  "With 2 years of experience developing live projects and robust case studies, my work starts with understanding the people using a product and what they are trying to achieve."}
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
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

              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white/65 hover:text-white transition-colors underline underline-offset-4 decoration-white/25 hover:decoration-[#2563eb]"
              >
                <span>Career &amp; Accreditations</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </motion.div>

          {/* Right Offset Portrait Frame */}
          <motion.div
            initial={{ opacity: 0.9, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 lg:mt-20"
          >
            <div className="group relative aspect-[528/495] w-full max-w-[490px] lg:ml-auto rounded-2xl overflow-hidden bg-[#121212] border border-white/10">
              <Image
                src="/images/profile.jpg"
                alt="Md. Shihabul Islam — UX/UI Designer"
                fill
                sizes="(max-width: 1024px) 100vw, 490px"
                className="object-cover transition-all duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs">
                <div>
                  <p className="font-semibold text-white">Md. Shihabul Islam</p>
                  <p className="text-white/60">UX/UI Designer &bull; Dhaka</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white/85">
                  2+ Yrs
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
