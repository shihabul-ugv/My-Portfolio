"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Edit2, Plus, Check, X } from "lucide-react";

export default function SkillManager({ initialSkills }: { initialSkills: any[] }) {
  const router = useRouter();
  const [skills, setSkills] = useState(initialSkills);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    order: 0,
  });

  const resetForm = () => {
    setFormData({ name: "", order: skills.length });
    setEditingId(null);
    setIsAdding(false);
  };

  const handleEdit = (skill: any) => {
    setFormData(skill);
    setEditingId(skill.id);
    setIsAdding(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    try {
      await fetch(`/api/skills/${id}`, { method: "DELETE" });
      setSkills(skills.filter(s => s.id !== id));
      router.refresh();
    } catch (e) {
      alert("Failed to delete");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        const res = await fetch(`/api/skills/${editingId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          const updated = await res.json();
          setSkills(skills.map(s => s.id === editingId ? updated.skill : s));
          resetForm();
          router.refresh();
        } else {
          const data = await res.json().catch(() => ({}));
          alert(`Failed to update skill: ${data.error || res.statusText || res.status}`);
          return;
        }
      } else {
        const res = await fetch(`/api/skills`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          const created = await res.json();
          setSkills([...skills, created.skill]);
          resetForm();
          router.refresh();
        } else {
          const data = await res.json().catch(() => ({}));
          alert(`Failed to create skill: ${data.error || res.statusText || res.status}`);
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
      <div className="rounded-2xl bg-[#121212] border border-white/10 p-6 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="inline-flex items-center gap-3 pl-4 pr-2.5 py-2 rounded-full bg-[#0a0a0a] border border-white/15 hover:border-[#3b82f6]/40 transition-colors"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
                {skill.name}
              </span>
              <div className="flex items-center gap-1 border-l border-white/15 pl-2.5">
                <button
                  onClick={() => handleEdit(skill)}
                  title="Edit skill"
                  className="p-1.5 rounded-full text-white/50 hover:text-[#60a5fa] hover:bg-white/[0.06] transition-colors"
                >
                  <Edit2 size={13} />
                </button>
                <button
                  onClick={() => handleDelete(skill.id)}
                  title="Delete skill"
                  className="p-1.5 rounded-full text-white/50 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
          {skills.length === 0 && !isAdding && (
            <div className="text-white/40 w-full text-center py-8 text-sm uppercase tracking-[0.18em]">
              No skills added yet.
            </div>
          )}
        </div>
      </div>

      {!isAdding && !editingId && (
        <button
          onClick={() => {
            resetForm();
            setIsAdding(true);
          }}
          className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#050505] font-semibold text-xs uppercase tracking-[0.16em] hover:bg-[#dbeafe] transition-all"
        >
          <Plus size={16} /> Add Skill
        </button>
      )}

      {(isAdding || editingId) && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-[#121212] p-6 sm:p-8 border border-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.5)] space-y-6"
        >
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <h3 className="text-xl font-semibold tracking-tight text-white">
              {editingId ? "Edit Skill" : "Add Skill"}
            </h3>
            <button type="button" onClick={resetForm} className="text-white/45 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="space-y-2.5">
            <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60 block">
              Skill Name (e.g. Figma, UI Design)
            </label>
            <input
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-white text-sm font-medium focus:outline-none focus:border-[#3b82f6] transition-colors"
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
