"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";
import { CERTIFICATES } from "@/lib/certificates";
import {
  getInitialProfile,
  getInitialExperiences,
  getInitialSkills,
  getInitialAcademics,
} from "@/lib/initial-data";
import { useResumeModal } from "@/context/ResumeModalContext";
import { FooterCta } from "@/components/editorial/FooterCta";

export default function AboutPage() {
  const { openResumeModal, prefetchResume } = useResumeModal();
  const [profile, setProfile] = useState<any>(() => getInitialProfile() || {});
  const [experiences, setExperiences] = useState<any[]>(() =>
    getInitialExperiences()
  );
  const [skills, setSkills] = useState<any[]>(() => getInitialSkills());
  const [academics, setAcademics] = useState<any[]>(() =>
    getInitialAcademics()
  );

  useEffect(() => {
    const timestamp = Date.now();
    fetch(`/api/profile?t=${timestamp}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data === "object" && !("error" in data))
          setProfile(data);
      })
      .catch(console.error);
    fetch(`/api/experience?t=${timestamp}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setExperiences(data);
      })
      .catch(console.error);
    fetch(`/api/skills?t=${timestamp}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setSkills(data);
      })
      .catch(console.error);
    fetch(`/api/academic?t=${timestamp}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setAcademics(data);
      })
      .catch(console.error);
  }, []);

  return (
    <main className="flex-1 relative bg-[#050505] text-white overflow-hidden">
      {/* Top Crimson Atmospheric Glow */}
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

        {/* Hero Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pb-20 border-b border-white/10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-7"
          >
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#60a5fa]">
              UX/UI Designer &bull; Dhaka, Bangladesh
            </p>
            <h1 className="text-[42px] sm:text-[62px] lg:text-[74px] font-semibold tracking-[-0.025em] leading-[1.08]">
              Curious about people.{" "}
              <span className="font-editorial italic font-semibold text-white/60 block">
                Intentional about design.
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-2xl">
              {profile?.shortBio?.trim()
                ? `${profile.shortBio.trim()} `
                : ""}
              {profile?.aboutText?.trim() ||
                "With 2 years of experience developing live projects and robust case studies, my work starts with understanding the people using a product and what they are trying to achieve."}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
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

              <a
                href="#certifications"
                className="px-5 py-3.5 rounded-full border border-white/20 text-sm text-white/80 hover:text-white hover:border-white/50 transition"
              >
                Accreditations
              </a>
              <a
                href="#experience"
                className="px-5 py-3.5 rounded-full border border-white/20 text-sm text-white/80 hover:text-white hover:border-white/50 transition"
              >
                Experience
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/5] w-full max-w-[380px] lg:ml-auto rounded-2xl overflow-hidden bg-[#121212] border border-white/15 shadow-2xl">
              <Image
                src="/images/profile.jpg"
                alt="Md. Shihabul Islam — UX/UI Designer"
                fill
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                <p className="font-semibold text-white">Md. Shihabul Islam</p>
                <p className="text-xs font-mono text-[#60a5fa] mt-0.5">
                  Shihab &bull; UX/UI Designer
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Skills & Capabilities */}
        <section id="skills" className="py-20 border-b border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#60a5fa] mb-2">
                Capabilities
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                Skills &amp; Stack
              </h2>
            </div>

            <div className="lg:col-span-8 flex flex-wrap gap-3">
              {skills.map((skill, idx) => (
                <span
                  key={skill.id || idx}
                  className="px-5 py-2.5 rounded-full bg-[#141414] border border-white/12 text-sm sm:text-base font-medium text-white/90 hover:border-[#2563eb] transition-colors"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Verified Certifications */}
        <section id="certifications" className="py-20 border-b border-white/10 scroll-mt-24">
          <div className="mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#60a5fa] mb-2">
              Credentials
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
              Verified Accreditations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {CERTIFICATES.map((cert) => (
              <a
                key={cert.id}
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-[#121212] border border-white/10 hover:border-[#2563eb]/60 p-6 sm:p-8 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#60a5fa]">
                      <Sparkles size={13} />
                      {cert.issuer} &bull; {cert.platform}
                    </span>
                    <span className="text-xs font-mono text-white/45">
                      {cert.issueDate}
                    </span>
                  </div>

                  <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-black/40 border border-white/10 mb-5">
                    <Image
                      src={cert.image}
                      alt={`${cert.issuer} ${cert.title}`}
                      fill
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <h3 className="text-xl font-medium text-white group-hover:text-[#60a5fa] transition-colors mb-2">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed mb-5">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/55">
                  <span>ID: {cert.verificationId}</span>
                  <span className="inline-flex items-center gap-1 text-white">
                    Verify Credential <ArrowUpRight size={13} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="py-20 border-b border-white/10 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#60a5fa] mb-2">
                Career History
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                Experience
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-10">
              {experiences.map((exp, idx) => (
                <div
                  key={exp.id || idx}
                  className="p-6 sm:p-8 rounded-2xl bg-[#121212] border border-white/10"
                >
                  <p className="text-xs font-mono uppercase tracking-widest text-[#60a5fa] mb-2">
                    {exp.period}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-medium text-white mb-3">
                    {exp.company} — {exp.role}
                  </h3>
                  <p className="text-base text-white/65 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Academic Background */}
        <section id="academic" className="py-20 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#60a5fa] mb-2">
                Education
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                Academic
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              {academics.map((acad, idx) => (
                <div
                  key={acad.id || idx}
                  className="p-6 sm:p-8 rounded-2xl bg-[#121212] border border-white/10"
                >
                  <p className="text-xs font-mono uppercase tracking-widest text-white/45 mb-2">
                    {acad.period}
                  </p>
                  <h3 className="text-2xl font-medium text-white mb-1">
                    {acad.degree}
                  </h3>
                  <p className="text-sm font-medium text-[#60a5fa] mb-3">
                    {acad.institution}
                  </p>
                  <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                    {acad.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <FooterCta profile={profile} />
    </main>
  );
}
