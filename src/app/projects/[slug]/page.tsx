import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { 
  ExternalLink, 
  ArrowLeft, 
  ArrowRight, 
  Target, 
  Lightbulb, 
  Layers, 
  Calendar, 
  User, 
  Monitor,
  Sparkles,
  Smartphone
} from "lucide-react";
import { getInitialProjects } from "@/lib/initial-data";
import { ProjectReadingBar } from "@/components/ProjectReadingBar";
import { CaseStudyMarkdown } from "@/components/CaseStudyMarkdown";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let project: any = null;

  try {
    project = await prisma.project.findUnique({
      where: { slug },
    });
  } catch (err) {
    console.error("Prisma error in project slug page:", err);
  }

  if (!project) {
    const fallbackProjects = getInitialProjects();
    project = fallbackProjects.find((p) => p.slug === slug) || null;
  }

  if (!project) {
    notFound();
  }

  // Fetch adjacent project for "Next Project" footer link
  let nextProject: any = null;
  try {
    nextProject = await prisma.project.findFirst({
      where: { 
        published: true,
        NOT: { id: project.id },
        slug: { notIn: ["smartpark-ai-parking-management", "lovekonnection-dating-app"] }
      },
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    });
  } catch {}

  if (!nextProject) {
    const fallbackProjects = getInitialProjects();
    nextProject = fallbackProjects.find((p) => 
      p.published && 
      p.id !== project.id && 
      p.slug !== "smartpark-ai-parking-management" && 
      p.slug !== "lovekonnection-dating-app"
    ) || null;
  }

  const isDealr = project.slug === "dealr-deals-app";

  return (
    <>
      {/* Scroll Reading Progress Bar */}
      <ProjectReadingBar />

      <main className="flex-1 px-4 sm:px-6 md:px-8 pt-28 sm:pt-36 pb-32 max-w-6xl mx-auto w-full">
        
        {/* Navigation Breadcrumbs */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link 
            href="/projects" 
            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-zinc-700 hover:text-black font-black uppercase tracking-wider text-xs border-2 border-zinc-900 shadow-[2px_2px_0px_0px_rgba(24,24,27,1)] hover:bg-zinc-100 transition-all"
          >
            <ArrowLeft strokeWidth={2.5} size={15} />
            <span>All Projects</span>
          </Link>

          <div className="hidden sm:flex items-center gap-2 text-xs font-mono font-bold text-zinc-500 uppercase">
            <span>Portfolio</span>
            <span>/</span>
            <span className="text-blue-600 font-bold truncate max-w-[200px]">{project.title}</span>
          </div>
        </div>

        {/* Case Study Editorial Header */}
        <header className="mb-14">
          {/* Category Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border-2 border-zinc-900 text-blue-700 text-xs font-black uppercase tracking-widest mb-4 shadow-[2px_2px_0px_0px_rgba(24,24,27,1)]">
            <Sparkles size={13} className="text-blue-600" />
            <span>UX/UI Case Study</span>
          </div>

          {/* Project Title */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-zinc-900 leading-[1.08] mb-6">
            {project.title}
          </h1>

          {/* Project Description / Hook */}
          {project.description && (
            <p className="text-lg sm:text-xl md:text-2xl text-zinc-600 font-medium leading-relaxed max-w-4xl mb-10">
              {project.description}
            </p>
          )}

          {/* Project Meta Bar (Grid of Badges) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 p-6 sm:p-8 bg-[#fbfbfa] border-4 border-zinc-900 shadow-[8px_8px_0px_0px_rgba(24,24,27,1)]">
            {project.role && (
              <div>
                <div className="flex items-center gap-1.5 text-zinc-400 mb-1">
                  <User size={13} />
                  <span className="text-[11px] font-black uppercase tracking-widest">Role &amp; Scope</span>
                </div>
                <p className="text-zinc-900 font-black text-sm sm:text-base uppercase tracking-wider">
                  {project.role}
                </p>
              </div>
            )}

            {project.timeline && (
              <div>
                <div className="flex items-center gap-1.5 text-zinc-400 mb-1">
                  <Calendar size={13} />
                  <span className="text-[11px] font-black uppercase tracking-widest">Timeline</span>
                </div>
                <p className="text-zinc-900 font-black text-sm sm:text-base uppercase tracking-wider">
                  {project.timeline}
                </p>
              </div>
            )}

            <div>
              <div className="flex items-center gap-1.5 text-zinc-400 mb-1">
                <Monitor size={13} />
                <span className="text-[11px] font-black uppercase tracking-widest">Platform</span>
              </div>
              <p className="text-zinc-900 font-black text-sm sm:text-base uppercase tracking-wider">
                {isDealr ? "iOS • Android • Web" : "Web • Tablet • Mobile"}
              </p>
            </div>

            {isDealr ? (
              <div className="col-span-2 md:col-span-1 flex flex-wrap md:justify-end gap-2">
                <a 
                  href="https://play.google.com/store/apps/details?id=de.dealrapp.app&hl=en" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-emerald-600 text-white font-black text-xs uppercase tracking-wider hover:bg-emerald-500 transition-colors shadow-[2px_2px_0px_0px_rgba(24,24,27,1)] border border-zinc-900"
                >
                  <Smartphone size={13} />
                  <span>Google Play</span>
                </a>
                <a 
                  href="https://apps.apple.com/de/app/dealr-deals-f%C3%BCr-deine-stadt/id6743126867?l=en-GB" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-zinc-900 text-white font-black text-xs uppercase tracking-wider hover:bg-blue-600 transition-colors shadow-[2px_2px_0px_0px_rgba(37,99,235,1)] border border-zinc-900"
                >
                  <Smartphone size={13} />
                  <span>App Store</span>
                </a>
              </div>
            ) : project.externalLink ? (
              <div className="col-span-2 md:col-span-1 flex items-center md:justify-end">
                <a 
                  href={project.externalLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-zinc-900 text-white font-black text-xs uppercase tracking-widest hover:bg-blue-600 transition-colors shadow-[4px_4px_0px_0px_rgba(37,99,235,1)] border-2 border-zinc-900"
                >
                  <span>View on Behance</span>
                  <ExternalLink size={14} strokeWidth={2.5} />
                </a>
              </div>
            ) : (
              <div className="col-span-2 md:col-span-1 flex items-center md:justify-end">
                <span className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider">
                  Live Showcase
                </span>
              </div>
            )}
          </div>
        </header>

        {/* Main Feature Hero Thumbnail */}
        {project.thumbnail && (
          <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-zinc-900 overflow-hidden mb-16 border-4 border-zinc-900 shadow-[12px_12px_0px_0px_rgba(24,24,27,1)]">
            <Image 
              src={project.thumbnail} 
              alt={project.title} 
              fill 
              sizes="(max-width: 1200px) 100vw, 1150px"
              className="object-cover object-top" 
              priority
              unoptimized={project.thumbnail.startsWith("data:")}
            />
          </div>
        )}

        {/* Side-by-Side The Challenge vs The Solution Grid */}
        {(project.problem || project.solution) && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16">
            
            {/* The Problem Card */}
            {project.problem && (
              <div className="p-6 sm:p-8 md:p-10 bg-white border-4 border-zinc-900 shadow-[8px_8px_0px_0px_rgba(24,24,27,1)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-zinc-200">
                    <div className="p-2.5 bg-rose-100 text-rose-700 border-2 border-zinc-900 shadow-[2px_2px_0px_0px_rgba(24,24,27,1)]">
                      <Target size={22} strokeWidth={2.5} />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-400 block">
                        Phase 01 // Challenge
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-900">
                        The Problem
                      </h2>
                    </div>
                  </div>
                  <p className="text-base sm:text-lg text-zinc-700 leading-relaxed font-medium">
                    {project.problem}
                  </p>
                </div>
              </div>
            )}

            {/* The Solution Card */}
            {project.solution && (
              <div className="p-6 sm:p-8 md:p-10 bg-white border-4 border-zinc-900 shadow-[8px_8px_0px_0px_rgba(37,99,235,1)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-zinc-200">
                    <div className="p-2.5 bg-blue-100 text-blue-700 border-2 border-zinc-900 shadow-[2px_2px_0px_0px_rgba(24,24,27,1)]">
                      <Lightbulb size={22} strokeWidth={2.5} />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-blue-600 block">
                        Phase 02 // Strategic Execution
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-900">
                        The Solution &amp; Impact
                      </h2>
                    </div>
                  </div>
                  <p className="text-base sm:text-lg text-zinc-700 leading-relaxed font-medium">
                    {project.solution}
                  </p>
                </div>
              </div>
            )}

          </section>
        )}

        {/* Detailed Case Study Walkthrough */}
        {project.caseStudy && (
          <section className="p-6 sm:p-10 md:p-14 bg-white border-4 border-zinc-900 shadow-[10px_10px_0px_0px_rgba(24,24,27,1)] mb-20">
            {/* Header Ribbon */}
            <div className="flex items-center justify-between mb-10 pb-6 border-b-4 border-zinc-900">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-600 text-white border-2 border-zinc-900 shadow-[2px_2px_0px_0px_rgba(24,24,27,1)]">
                  <Layers size={20} strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight text-zinc-900">
                    Case Study Walkthrough
                  </h3>
                  <span className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
                    In-Depth UX Documentation &bull; Product Architecture
                  </span>
                </div>
              </div>

              {project.externalLink && (
                <a
                  href={project.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-xs font-bold font-mono uppercase tracking-wider border border-zinc-300 rounded"
                >
                  <span>Behance Source</span>
                  <ExternalLink size={12} />
                </a>
              )}
            </div>

            {/* Markdown Body */}
            <CaseStudyMarkdown content={project.caseStudy} />
          </section>
        )}

        {/* Next Project Footer Strip */}
        <section className="pt-16 border-t-4 border-zinc-900">
          <div className="p-8 sm:p-12 bg-[#f8f8f5] border-4 border-zinc-900 shadow-[10px_10px_0px_0px_rgba(24,24,27,1)] flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl text-center md:text-left">
              <span className="text-xs font-mono font-black uppercase tracking-widest text-zinc-400 block mb-2">
                Continue Reading // Next Case Study
              </span>
              <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-zinc-900 mb-2">
                {nextProject ? nextProject.title : "All Case Studies"}
              </h3>
              {nextProject?.description && (
                <p className="text-sm sm:text-base text-zinc-600 line-clamp-2">
                  {nextProject.description}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
              <Link 
                href="/projects" 
                className="px-6 py-4 border-2 border-zinc-900 bg-white font-black uppercase tracking-widest text-xs hover:bg-zinc-100 transition-colors shadow-[4px_4px_0px_0px_rgba(24,24,27,1)]"
              >
                All Work
              </Link>
              {nextProject && (
                <Link 
                  href={`/projects/${nextProject.slug}`} 
                  className="inline-flex items-center gap-2.5 px-8 py-4 bg-zinc-900 text-white font-black uppercase tracking-widest text-xs hover:bg-blue-600 transition-colors shadow-[4px_4px_0px_0px_rgba(37,99,235,1)] border-2 border-zinc-900"
                >
                  <span>Explore Next</span>
                  <ArrowRight size={16} strokeWidth={3} />
                </Link>
              )}
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
