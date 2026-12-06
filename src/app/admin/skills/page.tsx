import { prisma } from "@/lib/prisma";
import SkillManager from "./SkillManager";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function SkillsPage() {
  const skills = await prisma.skill.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <div className="max-w-6xl mx-auto p-6 sm:p-8 lg:p-10 space-y-10">
      <div className="space-y-1.5 border-b border-white/10 pb-7">
        <div className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#2563eb]" />
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#60a5fa]">
            Capabilities &amp; Tools
          </p>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
          Manage Skills
        </h1>
        <p className="text-sm text-white/55">
          Design disciplines, prototyping tools, and core strengths.
        </p>
      </div>
      <SkillManager initialSkills={skills} />
    </div>
  );
}

