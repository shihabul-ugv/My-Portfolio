"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Edit2, Plus, Check, X } from "lucide-react";

export default function ExperienceManager({ initialExperiences }: { initialExperiences: any[] }) {
  const router = useRouter();
  const [experiences, setExperiences] = useState(initialExperiences);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  
  const [formData, setFormData] = useState({
    role: "",
    company: "",
    period: "",
    description: "",
    order: 0,
  });

  const resetForm = () => {
    setFormData({ role: "", company: "", period: "", description: "", order: experiences.length });
    setEditingId(null);
    setIsAdding(false);
  };

  const handleEdit = (exp: any) => {
    setFormData(exp);
    setEditingId(exp.id);
    setIsAdding(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    try {
      await fetch(`/api/experience/${id}`, { method: "DELETE" });
      setExperiences(experiences.filter(e => e.id !== id));
      router.refresh();
    } catch (e) {
      alert("Failed to delete");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        const res = await fetch(`/api/experience/${editingId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          const updated = await res.json();
          setExperiences(experiences.map(e => e.id === editingId ? updated.experience : e));
          resetForm();
          router.refresh();
        } else {
          const data = await res.json().catch(() => ({}));
          alert(`Failed to update experience: ${data.error || res.statusText || res.status}`);
          return;
        }
      } else {
        const res = await fetch(`/api/experience`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          const created = await res.json();
          setExperiences([...experiences, created.experience]);
          resetForm();
          router.refresh();
        } else {
          const data = await res.json().catch(() => ({}));
          alert(`Failed to create experience: ${data.error || res.statusText || res.status}`);
          return;
        }
      }
    } catch (error: any) {
      alert(`Failed to save: ${error?.message || error}`);
    }
  };

  return (
    <div className="space-y-8">
      {/* List */}
      <div className="rounded-2xl bg-[#121212] border border-white/10 overflow-hidden divide-y divide-white/[0.08] shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
        {experiences.map((exp) => (
          <div key={exp.id} className="flex items-center justify-between gap-4 p-6 sm:p-7 hover:bg-white/[0.02] transition-colors">
            <div className="min-w-0">
              <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-white">{exp.role}</h3>
              <p className="text-sm text-white/55 mt-1">
                {exp.company} <span className="text-white/25 mx-1.5">&bull;</span>{" "}
                <span className="font-mono text-xs text-[#60a5fa]">{exp.period}</span>
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => handleEdit(exp)}
                title="Edit experience"
                className="p-2.5 rounded-lg bg-[#0a0a0a] border border-white/15 text-white/60 hover:text-[#60a5fa] hover:border-[#3b82f6]/50 transition-colors"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={() => handleDelete(exp.id)}
                title="Delete experience"
                className="p-2.5 rounded-lg bg-[#0a0a0a] border border-white/15 text-white/50 hover:text-red-400 hover:border-red-500/40 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
        {experiences.length === 0 && !isAdding && (
          <div className="p-12 text-center text-white/40 text-sm uppercase tracking-[0.18em]">
            No experience added yet.
          </div>
        )}
      </div>

      {!isAdding && !editingId && (
        <button
          onClick={() => {
            resetForm();
            setIsAdding(true);
          }}
          className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#050505] font-semibold text-xs uppercase tracking-[0.16em] hover:bg-[#dbeafe] transition-all"
        >
          <Plus size={16} /> Add Experience
        </button>
      )}

      {(isAdding || editingId) && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-[#121212] p-6 sm:p-10 border border-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.5)] space-y-6"
        >
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
            <h3 className="text-xl font-semibold tracking-tight text-white">
              {editingId ? "Edit Experience" : "Add Experience"}
            </h3>
            <button type="button" onClick={resetForm} className="text-white/45 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2.5">
              <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60 block">
                Role / Job Title
              </label>
              <input
                required
                placeholder="e.g. UX/UI Designer"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-white text-sm font-medium placeholder:text-white/25 focus:outline-none focus:border-[#3b82f6] transition-colors"
              />
            </div>
            <div className="space-y-2.5">
              <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60 block">
                Company Name
              </label>
              <input
                required
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-white text-sm font-medium focus:outline-none focus:border-[#3b82f6] transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60 block">
              Period (e.g. 2020 - 2022)
            </label>
            <input
              required
              value={formData.period}
              onChange={(e) => setFormData({ ...formData, period: e.target.value })}
              className="w-full px-4 py-3.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-white text-sm font-medium focus:outline-none focus:border-[#3b82f6] transition-colors"
            />
          </div>

          <div className="space-y-2.5">
            <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60 block">
              Description (Markdown supported)
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={5}
              className="w-full px-4 py-3.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-white text-sm leading-relaxed focus:outline-none focus:border-[#3b82f6] transition-colors"
            />
          </div>

          <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-white/[0.08]">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white text-[#050505] font-semibold text-xs uppercase tracking-[0.16em] hover:bg-[#dbeafe] transition-all"
            >
              <Check size={16} /> Save
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white/75 font-semibold text-xs uppercase tracking-[0.16em] hover:bg-white/[0.06] hover:text-white transition-all"
            >
              <X size={16} /> Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
