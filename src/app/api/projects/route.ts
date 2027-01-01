import { isAuthenticated } from "@/lib/check-auth";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getInitialProjects } from "@/lib/initial-data";
import { resolvePublicThumbnail } from "@/lib/thumbnail";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const noCacheHeaders = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  "CDN-Cache-Control": "no-store",
  "Vercel-CDN-Cache-Control": "no-store",
};

export async function GET(req: NextRequest) {
  let publishedOnly = false;
  try {
    const url = new URL(req.url);
    publishedOnly = url.searchParams.get("published") === "true";
    const summaryOnly = url.searchParams.get("summary") === "1";

    const excludedSlugs = ["smartpark-ai-parking-management", "lovekonnection-dating-app"];
    const whereClause = publishedOnly 
      ? { published: true, slug: { notIn: excludedSlugs } } 
      : { slug: { notIn: excludedSlugs } };

    const summarySelect = {
      id: true,
      title: true,
      slug: true,
      description: true,
      thumbnail: true,
      role: true,
      timeline: true,
      externalLink: true,
      published: true,
      order: true,
      createdAt: true,
      updatedAt: true,
    };

    let projects: any[] = await prisma.project.findMany({
      where: whereClause,
      ...(summaryOnly ? { select: summarySelect } : {}),
      orderBy: [{ order: "asc" }, { createdAt: "desc" }]
    });

    const initialProjects = getInitialProjects().filter(p => !excludedSlugs.includes(p.slug));
    const existingSlugs = new Set(projects.map((p: any) => p.slug));
    const missing = initialProjects.filter(p => !existingSlugs.has(p.slug));

    if (missing.length > 0) {
      try {
        for (const pr of missing) {
          const existingById = await prisma.project.findUnique({ where: { id: pr.id } });
          if (existingById) {
            // Already exists by ID: preserve user's thumbnail and custom data!
            await prisma.project.update({
              where: { id: pr.id },
              data: {
                thumbnail: existingById.thumbnail || pr.thumbnail,
                order: existingById.order !== undefined && existingById.order !== null ? existingById.order : (pr.order !== undefined ? Number(pr.order) : 0),
              }
            });
          } else {
            await prisma.project.create({
              data: {
                id: pr.id,
                title: pr.title,
                slug: pr.slug,
                description: pr.description,
                thumbnail: pr.thumbnail,
                role: pr.role,
                timeline: pr.timeline,
                problem: pr.problem,
                solution: pr.solution,
                externalLink: pr.externalLink,
                caseStudy: pr.caseStudy,
                published: Boolean(pr.published),
                order: pr.order !== undefined ? Number(pr.order) : 0,
                createdAt: pr.createdAt ? new Date(pr.createdAt) : undefined,
              }
            });
          }
        }
        projects = await prisma.project.findMany({
          where: whereClause,
          ...(summaryOnly ? { select: summarySelect } : {}),
          orderBy: [{ order: "asc" }, { createdAt: "desc" }]
        });
      } catch (syncErr) {
        console.error("Auto-sync missing projects error:", syncErr);
        const missingToAdd = publishedOnly ? missing.filter(p => p.published) : missing;
        projects = [...missingToAdd, ...projects].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      }
    }

    if (projects.length === 0) {
      const fallback = publishedOnly ? initialProjects.filter(p => p.published) : initialProjects;
      return NextResponse.json(
        fallback
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
          .map((p) => ({ ...p, thumbnail: resolvePublicThumbnail(p) })),
        { headers: noCacheHeaders }
      );
    }

    return NextResponse.json(
      projects.map((p) => ({ ...p, thumbnail: resolvePublicThumbnail(p) })),
      { headers: noCacheHeaders }
    );
  } catch (error) {
    console.error("Projects GET error:", error);
    const initialProjects = getInitialProjects().filter(p => !["smartpark-ai-parking-management", "lovekonnection-dating-app"].includes(p.slug));
    const fallback = publishedOnly ? initialProjects.filter(p => p.published) : initialProjects;
    return NextResponse.json(fallback.sort((a, b) => (a.order ?? 0) - (b.order ?? 0)), { headers: noCacheHeaders });
  }
}

export async function POST(req: NextRequest) {
  try {
    const authed = await isAuthenticated(req);
    
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: noCacheHeaders });
    }

    const body = await req.json();
    const { 
      title, slug, description, thumbnail, 
      role, timeline, problem, solution, 
      externalLink, caseStudy, published,
      order
    } = body;

    const project = await prisma.project.create({
      data: {
        title,
        slug,
        description,
        thumbnail: thumbnail || null,
        role: role || null,
        timeline: timeline || null,
        problem: problem || null,
        solution: solution || null,
        externalLink: externalLink || null,
        caseStudy: caseStudy || null,
        published: Boolean(published),
        order: order !== undefined ? Number(order) : 0,
      }
    });

    try {
      revalidatePath("/", "layout");
      revalidatePath("/projects", "layout");
      revalidatePath("/projects/[slug]", "page");
      revalidatePath(`/projects/${slug}`);
      revalidatePath("/admin/projects");
    } catch {}

    return NextResponse.json(project, { status: 201, headers: noCacheHeaders });
  } catch (error: any) {
    console.error("Failed to create project:", error);
    return NextResponse.json({ error: error?.message || "Internal Server Error" }, { status: 500, headers: noCacheHeaders });
  }
}
