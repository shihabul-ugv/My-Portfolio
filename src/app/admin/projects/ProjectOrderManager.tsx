"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  ArrowDown,
  Edit,
  Check,
  AlertCircle,
  Sparkles,
  Home,
  Layers,
} from "lucide-react";
import { DeleteProjectButton } from "../components/DeleteProjectButton";

interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  thumbnail?: string | null;
  published: boolean;
  order: number;
  createdAt: string | Date;
}

export default function ProjectOrderManager({
  initialProjects,
}: {
  initialProjects: ProjectItem[];
}) {
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saved" | "error">(
    "idle"
  );
  const [statusMessage, setStatusMessage] = useState("");

  const saveOrder = async (updatedProjects: ProjectItem[]) => {
    setIsSaving(true);
    setSaveStatus("idle");
    try {
      const items = updatedProjects.map((p, idx) => ({
        id: p.id,
        order: idx,
      }));

      const res = await fetch("/api/projects/reorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });

      if (!res.ok) {
        throw new Error("Failed to save project order");
      }

      setSaveStatus("saved");
      setStatusMessage("Order saved!");
      setTimeout(() => setSaveStatus("idle"), 3000);
    } catch (err: any) {
      console.error(err);
      setSaveStatus("error");
      setStatusMessage(err.message || "Could not save order");
    } finally {
      setIsSaving(false);
    }
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const updated = [...projects];
    const temp = updated[index - 1];
    updated[index - 1] = updated[index];
    updated[index] = temp;
    updated.forEach((p, idx) => (p.order = idx));
    setProjects(updated);
    saveOrder(updated);
  };

  const moveDown = (index: number) => {
    if (index === projects.length - 1) return;
    const updated = [...projects];
    const temp = updated[index + 1];
    updated[index + 1] = updated[index];
    updated[index] = temp;
    updated.forEach((p, idx) => (p.order = idx));
    setProjects(updated);
    saveOrder(updated);
  };

  return (
    <div className="space-y-6">
      {/* Reorder Guide Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-[#121212] border border-white/10">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2563eb]/15 border border-[#2563eb]/35 text-[11px] font-mono uppercase tracking-wider text-[#60a5fa] shrink-0">
            <Sparkles size={13} /> Order
          </span>
          <p className="text-xs sm:text-sm text-white/65">
            Use the <strong className="text-white">Up / Down arrows</strong> to
            reorder. Top 6 appear on Homepage; all published items appear on Projects.
          </p>
        </div>

        {saveStatus === "saved" && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-xs font-mono text-emerald-300">
            <Check size={13} /> {statusMessage}
          </span>
        )}
        {saveStatus === "error" && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/35 text-xs font-mono text-rose-300">
            <AlertCircle size={13} /> {statusMessage}
          </span>
        )}
        {isSaving && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2563eb]/15 border border-[#2563eb]/35 text-xs font-mono text-[#60a5fa]">
            Saving...
          </span>
        )}
      </div>

      {/* Editorial Dark Projects Table */}
      <div className="rounded-2xl bg-[#121212] border border-white/10 overflow-x-auto shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
        <table className="w-full text-left min-w-[700px]">
          <thead className="bg-white/[0.03] border-b border-white/10">
            <tr className="text-[11px] font-mono uppercase tracking-[0.18em] text-white/45">
              <th className="px-6 py-4 w-36 whitespace-nowrap">Order</th>
              <th className="px-6 py-4">Project</th>
              <th className="px-6 py-4 w-40 whitespace-nowrap">Placement</th>
              <th className="px-6 py-4 w-36 whitespace-nowrap">Status</th>
              <th className="px-6 py-4 text-right w-28 whitespace-nowrap">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.07]">
            {projects.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-8 py-14 text-center text-white/45 text-sm font-mono uppercase tracking-widest"
                >
                  No projects found. Create your first project to get started.
                </td>
              </tr>
            ) : (
              projects.map((project, index) => {
                const isHomepage = index < 6;
                return (
                  <tr
                    key={project.id}
                    className="hover:bg-white/[0.03] transition-colors group"
                  >
                    {/* Order Controls */}
                    <td className="px-6 py-4 align-middle whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-semibold border border-white/15 bg-[#0a0a0a] text-white/85 shrink-0">
                          #{index + 1}
                        </span>
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => moveUp(index)}
                            disabled={index === 0 || isSaving}
                            title="Move Up"
                            className="w-7 h-7 rounded-md border border-white/15 bg-[#0a0a0a] text-white/75 flex items-center justify-center hover:bg-[#2563eb] hover:border-[#2563eb] hover:text-white disabled:opacity-25 disabled:pointer-events-none transition cursor-pointer"
                          >
                            <ArrowUp size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveDown(index)}
                            disabled={index === projects.length - 1 || isSaving}
                            title="Move Down"
                            className="w-7 h-7 rounded-md border border-white/15 bg-[#0a0a0a] text-white/75 flex items-center justify-center hover:bg-[#2563eb] hover:border-[#2563eb] hover:text-white disabled:opacity-25 disabled:pointer-events-none transition cursor-pointer"
                          >
                            <ArrowDown size={13} />
                          </button>
                        </div>
                      </div>
                    </td>

                    {/* Project Title & Cover */}
                    <td className="px-6 py-4 align-middle">
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-16 h-12 rounded-lg bg-[#0a0a0a] border border-white/15 shrink-0 overflow-hidden flex items-center justify-center">
                          {project.thumbnail ? (
                            <img
                              src={project.thumbnail}
                              alt={project.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-[10px] font-mono text-white/30">
                              None
                            </span>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-medium text-sm sm:text-base text-white group-hover:text-[#60a5fa] transition-colors truncate max-w-xs sm:max-w-md">
                            {project.title}
                          </div>
                          <div className="text-xs font-mono text-white/40 mt-0.5 truncate">
                            /{project.slug}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Placement Badge */}
                    <td className="px-6 py-4 align-middle whitespace-nowrap">
                      {isHomepage ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border border-[#2563eb]/40 bg-[#2563eb]/15 text-[#60a5fa] whitespace-nowrap">
                          <Home size={11} /> Home #{index + 1}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border border-white/15 bg-white/[0.04] text-white/55 whitespace-nowrap">
                          <Layers size={11} /> Archive
                        </span>
                      )}
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4 align-middle whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border whitespace-nowrap ${
                          project.published
                            ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-300"
                            : "bg-amber-500/15 border-amber-500/35 text-amber-300"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            project.published ? "bg-emerald-400" : "bg-amber-400"
                          }`}
                        />
                        {project.published ? "Published" : "Draft"}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 align-middle text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/projects/${project.id}/edit`}
                          className="p-2 rounded-lg border border-white/15 bg-[#0a0a0a] text-white/80 hover:bg-[#2563eb] hover:border-[#2563eb] hover:text-white transition"
                          title="Edit Project"
                        >
                          <Edit size={15} />
                        </Link>
                        <DeleteProjectButton id={project.id} />
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
