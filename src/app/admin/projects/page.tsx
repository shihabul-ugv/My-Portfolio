import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import ProjectOrderManager from "./ProjectOrderManager";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({
    where: {
      slug: {
        notIn: ["smartpark-ai-parking-management", "lovekonnection-dating-app"],
      },
    },
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
  });

  return (
    <div className="max-w-6xl mx-auto p-6 sm:p-8 lg:p-10 space-y-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 pb-7 border-b border-white/10">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#2563eb]" />
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#60a5fa]">
              Case Study Catalog
            </p>
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            Projects Manager
          </h1>
          <p className="text-sm text-white/55">
            Reorder, edit case studies, and manage published portfolio works.
          </p>
        </div>

        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-[#050505] text-sm font-semibold hover:bg-[#f0f0f0] hover:shadow-[0_12px_32px_rgba(37,99,235,0.28)] transition-all shrink-0"
        >
          <PlusCircle size={18} />
          <span>New Project</span>
        </Link>
      </div>

      <ProjectOrderManager initialProjects={projects as any[]} />
    </div>
  );
}
