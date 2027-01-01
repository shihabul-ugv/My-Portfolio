import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Smartphone } from "lucide-react";
import { getInitialProjects, getInitialProfile } from "@/lib/initial-data";
import { ProjectReadingBar } from "@/components/ProjectReadingBar";
import { CaseStudyMarkdown } from "@/components/CaseStudyMarkdown";
import { FooterCta } from "@/components/editorial/FooterCta";
import { isUnoptimizedThumb, resolvePublicThumbnail } from "@/lib/thumbnail";

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const excludedSlugs = [
    "smartpark-ai-parking-management",
    "lovekonnection-dating-app",
  ];
  const initialSlugs = getInitialProjects()
    .filter((p) => p.published && !excludedSlugs.includes(p.slug))
    .map((p) => ({ slug: p.slug }));

  try {
    const dbProjects = await prisma.project.findMany({
      where: {
        published: true,
        slug: { notIn: excludedSlugs },
      },
      select: { slug: true },
    });
    const seen = new Set(initialSlugs.map((item) => item.slug));
    for (const p of dbProjects) {
      if (p.slug && !seen.has(p.slug)) {
        seen.add(p.slug);
        initialSlugs.push({ slug: p.slug });
      }
    }
  } catch {
    // Fallback to initial slugs during offline build
  }

  return initialSlugs;
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let project: any = null;
  let profile: any = getInitialProfile() || {};
  let moreProjects: any[] = [];

  try {
    const [dbProject, dbProfile, candidateRelated] = await Promise.all([
      prisma.project.findUnique({
        where: { slug },
      }),
      prisma.profile.findFirst({
        select: { name: true, email: true, resumeUrl: true },
      }),
      prisma.project.findMany({
        where: {
          published: true,
          slug: {
            notIn: [
              slug,
              "smartpark-ai-parking-management",
              "lovekonnection-dating-app",
            ],
          },
        },
        select: {
          id: true,
          title: true,
          slug: true,
          thumbnail: true,
          updatedAt: true,
        },
        orderBy: [{ order: "asc" }, { createdAt: "desc" }],
        take: 2,
      }),
    ]);

    project = dbProject;
    if (dbProfile) profile = dbProfile;
    if (candidateRelated) moreProjects = candidateRelated;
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

  if (!moreProjects || moreProjects.length === 0) {
    const fallbackProjects = getInitialProjects();
    moreProjects = fallbackProjects
      .filter(
        (p) =>
          p.published &&
          p.id !== project.id &&
          p.slug !== "smartpark-ai-parking-management" &&
          p.slug !== "lovekonnection-dating-app"
      )
      .slice(0, 2);
  }

  const isDealr = project.slug === "dealr-deals-app";
  const isStockFlow = project.slug === "stockflow-inventory-procurement-erp";
  const heroThumb = resolvePublicThumbnail(project);
  const resolvedMoreProjects = moreProjects.map((item) => ({
    ...item,
    thumbnail: resolvePublicThumbnail(item),
  }));

  return (
    <>
      <ProjectReadingBar />

      <main className="flex-1 relative bg-[#050505] text-white overflow-hidden">
        {/* Top Atmospheric Wine / Crimson Rays Fade (like atiasilvia.com subpages) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[520px]"
          style={{
            background:
              "radial-gradient(ellipse 95% 75% at 50% 0%, rgba(37, 99, 235,0.44) 0%, rgba(15, 37, 110,0.38) 42%, rgba(5,5,5,0) 85%)",
          }}
        />

        <div className="relative z-10 max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-36 pb-20">
          {/* Top Back Breadcrumb */}
          <div className="mb-10">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/60 hover:text-white transition-colors"
            >
              <ArrowLeft size={15} />
              <span>All Case Studies</span>
            </Link>
          </div>

          {/* Centered Editorial Case Study Header */}
          <header className="text-center max-w-4xl mx-auto mb-14">
            <h1 className="text-[36px] sm:text-[56px] lg:text-[68px] font-semibold tracking-[-0.025em] leading-[1.1] text-white mb-5">
              {project.title}
            </h1>

            <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm text-white/70 font-normal">
              <span>UX/UI Case Study</span>
              {project.timeline && (
                <>
                  <span className="text-[#2563eb]">&bull;</span>
                  <span>{project.timeline}</span>
                </>
              )}
              {project.role && (
                <>
                  <span className="text-[#2563eb]">&bull;</span>
                  <span>{project.role}</span>
                </>
              )}
            </div>
          </header>

          {/* Two-Column Executive Lead Summary */}
          {(project.description || project.problem) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 max-w-5xl mx-auto mb-14 text-[16px] sm:text-[18px] leading-[1.6] text-white/75">
              <p>{project.description}</p>
              <p className="text-white/60">{project.problem}</p>
            </div>
          )}

          {/* Full-Width Rounded Feature Showcase Cover */}
          {heroThumb && (
            <div className="relative aspect-[808/632] max-w-4xl mx-auto w-full rounded-2xl overflow-hidden bg-[#121212] border border-white/10 mb-16 sm:mb-20 shadow-[0_30px_90px_rgba(0,0,0,0.6)]">
              <Image
                src={heroThumb}
                alt={project.title}
                fill
                sizes="(max-width: 1200px) 100vw, 960px"
                className="object-cover object-center"
                priority
                unoptimized={isUnoptimizedThumb(heroThumb)}
              />
            </div>
          )}

          {/* Sticky Dark #121212 Overview Sidebar + Editorial Narrative Gallery */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Sticky #121212 Overview Card */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 rounded-2xl bg-[#121212] border border-white/10 p-6 sm:p-8 space-y-6">
              <h2 className="text-xl font-medium tracking-tight text-white pb-4 border-b border-white/10">
                Overview
              </h2>

              <dl className="space-y-4 text-sm">
                {project.role && (
                  <div className="flex justify-between gap-4 border-b border-white/[0.06] pb-3">
                    <dt className="text-white/45 shrink-0">Role</dt>
                    <dd className="text-right text-white font-medium">
                      {project.role}
                    </dd>
                  </div>
                )}

                {project.timeline && (
                  <div className="flex justify-between gap-4 border-b border-white/[0.06] pb-3">
                    <dt className="text-white/45 shrink-0">Timeline</dt>
                    <dd className="text-right text-white font-medium">
                      {project.timeline}
                    </dd>
                  </div>
                )}

                <div className="flex justify-between gap-4 border-b border-white/[0.06] pb-3">
                  <dt className="text-white/45 shrink-0">Platform</dt>
                  <dd className="text-right text-white font-medium">
                    {isStockFlow
                      ? "Web App (Desktop 1440px)"
                      : isDealr
                      ? "iOS, Android & Web"
                      : "Web & Responsive"}
                  </dd>
                </div>

                {project.solution && (
                  <div className="pt-1">
                    <dt className="text-white/45 mb-2">Outcome &amp; Impact</dt>
                    <dd className="text-white/75 leading-relaxed text-[13.5px]">
                      {project.solution}
                    </dd>
                  </div>
                )}
              </dl>

              {/* External Action Pill(s) */}
              <div className="pt-2 flex flex-col gap-2.5">
                {project.externalLink && (
                  <a
                    href={project.externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-pill-btn w-full justify-center"
                  >
                    <ArrowUpRight size={16} className="pill-arrow" />
                    <span className="pill-label">Explore on Behance</span>
                  </a>
                )}

                {isDealr && (
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <a
                      href="https://play.google.com/store/apps/details?id=de.dealrapp.app&hl=en"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full border border-white/20 text-xs text-white/85 hover:bg-white hover:text-[#050505] transition"
                    >
                      <Smartphone size={13} />
                      <span>Play Store</span>
                    </a>
                    <a
                      href="https://apps.apple.com/de/app/dealr-deals-f%C3%BCr-deine-stadt/id6743126867?l=en-GB"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full border border-white/20 text-xs text-white/85 hover:bg-white hover:text-[#050505] transition"
                    >
                      <Smartphone size={13} />
                      <span>App Store</span>
                    </a>
                  </div>
                )}
              </div>
            </aside>

            {/* Right Markdown Case Study Story */}
            <div className="lg:col-span-8">
              {project.caseStudy ? (
                <CaseStudyMarkdown content={project.caseStudy} />
              ) : (
                <p className="text-white/60 text-lg leading-relaxed">
                  {project.solution || project.description}
                </p>
              )}
            </div>
          </div>

          {/* Bottom "More Work." 2-Card Cross-Link Section */}
          {resolvedMoreProjects.length > 0 && (
            <section className="mt-28 pt-16 border-t border-white/10">
              <div className="flex items-end justify-between gap-4 mb-10">
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                  More work.
                </h2>
                <Link
                  href="/projects"
                  className="text-xs font-mono uppercase tracking-widest text-white/55 hover:text-white transition"
                >
                  View All &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {resolvedMoreProjects.map((item) => (
                  <Link
                    key={item.id || item.slug}
                    href={`/projects/${item.slug}`}
                    className="group block"
                  >
                    <div className="relative aspect-[808/632] w-full rounded-2xl overflow-hidden bg-[#121212] border border-white/10 mb-4">
                      {item.thumbnail ? (
                        <Image
                          src={item.thumbnail}
                          alt={item.title}
                          fill
                          unoptimized={isUnoptimizedThumb(item.thumbnail)}
                          className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      ) : null}
                    </div>
                    <h3 className="text-xl font-medium text-white group-hover:text-[#60a5fa] transition-colors">
                      {item.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        <FooterCta profile={profile} />
      </main>
    </>
  );
}
