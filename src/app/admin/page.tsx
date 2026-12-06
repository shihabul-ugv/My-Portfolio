import { prisma } from "@/lib/prisma";
import Link from "next/link";
import {
  FolderKanban,
  Briefcase,
  GraduationCap,
  Wrench,
  UserCircle,
  PlusCircle,
  ArrowUpRight,
  FileText,
} from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminIndex() {
  const [projectCount, publishedCount, expCount, academicCount, skillCount, profile] =
    await Promise.all([
      prisma.project.count({
        where: {
          slug: {
            notIn: ["smartpark-ai-parking-management", "lovekonnection-dating-app"],
          },
        },
      }),
      prisma.project.count({
        where: {
          published: true,
          slug: {
            notIn: ["smartpark-ai-parking-management", "lovekonnection-dating-app"],
          },
        },
      }),
      prisma.experience.count(),
      prisma.academic.count(),
      prisma.skill.count(),
      prisma.profile.findFirst(),
    ]);

  const stats = [
    {
      label: "Case Studies",
      value: projectCount,
      sub: `${publishedCount} published live`,
      href: "/admin/projects",
      icon: FolderKanban,
    },
    {
      label: "Experiences",
      value: expCount,
      sub: "Career roles documented",
      href: "/admin/experience",
      icon: Briefcase,
    },
    {
      label: "Academic",
      value: academicCount,
      sub: "Degrees & education",
      href: "/admin/academic",
      icon: GraduationCap,
    },
    {
      label: "Skills",
      value: skillCount,
      sub: "Core capabilities",
      href: "/admin/skills",
      icon: Wrench,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 sm:p-8 lg:p-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-7 border-b border-white/10">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#2563eb]" />
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#60a5fa]">
              Portfolio Studio &bull; UX/UI Designer
            </p>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
            Welcome back, {profile?.name || "Shihabul"}.
          </h1>
          <p className="text-sm text-white/55">
            Manage case studies, reorder homepage projects, update your resume, and refine profile copy.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/admin/projects/new"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#050505] text-sm font-semibold hover:bg-[#f0f0f0] hover:shadow-[0_12px_32px_rgba(37,99,235,0.28)] transition-all"
          >
            <PlusCircle size={17} />
            <span>New Project</span>
          </Link>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 text-sm font-medium text-white/85 hover:text-white hover:border-white/45 transition-all"
          >
            <span>Open Live Site</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group p-6 rounded-2xl bg-[#121212] border border-white/10 hover:border-[#2563eb]/60 transition-all flex flex-col justify-between gap-6"
            >
              <div className="flex items-center justify-between">
                <span className="p-2.5 rounded-xl bg-[#2563eb]/15 border border-[#2563eb]/30 text-[#60a5fa]">
                  <Icon size={18} />
                </span>
                <ArrowUpRight
                  size={16}
                  className="text-white/30 group-hover:text-white group-hover:translate-x-0.5 transition-all"
                />
              </div>

              <div>
                <div className="text-4xl font-semibold tracking-tight text-white">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-white/90 mt-1">
                  {stat.label}
                </div>
                <div className="text-xs text-white/45 mt-0.5">{stat.sub}</div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href="/admin/profile"
          className="group p-7 rounded-2xl bg-[#121212] border border-white/10 hover:border-white/25 transition-all flex items-start justify-between gap-4"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#60a5fa]">
              <UserCircle size={14} /> Identity &amp; CV
            </div>
            <h2 className="text-xl font-medium text-white group-hover:text-[#60a5fa] transition-colors">
              Profile &amp; Resume Settings
            </h2>
            <p className="text-sm text-white/55 leading-relaxed">
              Update your brand logo, biography copy, contact email, and PDF resume previewed on the website.
            </p>
          </div>
          <span className="p-2.5 rounded-full bg-white/[0.06] text-white/70 group-hover:bg-white group-hover:text-[#050505] transition-all shrink-0">
            <FileText size={16} />
          </span>
        </Link>

        <Link
          href="/admin/projects"
          className="group p-7 rounded-2xl bg-[#121212] border border-white/10 hover:border-white/25 transition-all flex items-start justify-between gap-4"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#60a5fa]">
              <FolderKanban size={14} /> Portfolio Index
            </div>
            <h2 className="text-xl font-medium text-white group-hover:text-[#60a5fa] transition-colors">
              Reorder &amp; Edit Case Studies
            </h2>
            <p className="text-sm text-white/55 leading-relaxed">
              Control project ordering, upload Behance cover images, and update full markdown case studies.
            </p>
          </div>
          <span className="p-2.5 rounded-full bg-white/[0.06] text-white/70 group-hover:bg-white group-hover:text-[#050505] transition-all shrink-0">
            <ArrowUpRight size={16} />
          </span>
        </Link>
      </div>
    </div>
  );
}
