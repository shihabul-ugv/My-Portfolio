"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Edit2, Plus, Check, X, GraduationCap } from "lucide-react";

export default function AcademicManager({ initialAcademics }: { initialAcademics: any[] }) {
  const router = useRouter();
  const [academics, setAcademics] = useState(initialAcademics);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    degree: "",
    institution: "",
    period: "",
    description: "",
    order: 0,
  });

  const resetForm = () => {
    setFormData({ degree: "", institution: "", period: "", description: "", order: academics.length });
    setEditingId(null);
    setIsAdding(false);
  };

  const handleEdit = (item: any) => {
    setFormData({
      degree: item.degree || "",
      institution: item.institution || "",
      period: item.period || "",
      description: item.description || "",
      order: item.order ?? academics.length,
    });
    setEditingId(item.id);
    setIsAdding(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this academic qualification?")) return;
    try {
      const res = await fetch(`/api/academic/${id}`, { method: "DELETE" });
      if (res.ok) {
        setAcademics(academics.filter(a => a.id !== id));
        router.refresh();
      } else {
        alert("Failed to delete entry");
      }
    } catch (e) {
      alert("Failed to delete entry");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingId) {
        const res = await fetch(`/api/academic/${editingId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          const updated = await res.json();
          setAcademics(academics.map(a => a.id === editingId ? updated.academic : a));
          resetForm();
          router.refresh();
        } else {
          const data = await res.json().catch(() => ({}));
          alert(`Failed to update entry: ${data.error || res.statusText || res.status}`);
        }
      } else {
        const res = await fetch(`/api/academic`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          const created = await res.json();
          setAcademics([...academics, created.academic]);
          resetForm();
          router.refresh();
        } else {
          const data = await res.json().catch(() => ({}));
          alert(`Failed to create entry: ${data.error || res.statusText || res.status}`);
        }
      }
    } catch (error) {
      alert("An error occurred while saving");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* List */}
      <div className="rounded-2xl bg-[#121212] border border-white/10 overflow-hidden divide-y divide-white/[0.08] shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
        {academics.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between p-6 sm:p-7 hover:bg-white/[0.02] transition-colors gap-5"
          >
            <div className="space-y-2 min-w-0">
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-lg bg-[#2563eb]/15 border border-[#3b82f6]/30 text-[#60a5fa] shrink-0">
                  <GraduationCap size={17} />
                </span>
                <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-white">{item.degree}</h3>
              </div>
              <p className="text-sm text-white/60">
                {item.institution} <span className="text-white/25 mx-1.5">&bull;</span>{" "}
                <span className="font-mono text-xs text-[#60a5fa]">{item.period}</span>
              </p>
              {item.description && (
                <p className="text-xs sm:text-sm text-white/45 max-w-2xl whitespace-pre-wrap leading-relaxed">
                  {item.description}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
              <button
                onClick={() => handleEdit(item)}
                title="Edit entry"
                className="p-2.5 rounded-lg bg-[#0a0a0a] border border-white/15 text-white/60 hover:text-[#60a5fa] hover:border-[#3b82f6]/50 transition-colors"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                title="Delete entry"
                className="p-2.5 rounded-lg bg-[#0a0a0a] border border-white/15 text-white/50 hover:text-red-400 hover:border-red-500/40 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}

        {academics.length === 0 && !isAdding && (
          <div className="p-12 text-center text-white/40 text-sm uppercase tracking-[0.18em]">
            No academic qualifications added yet.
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
          <Plus size={16} /> Add Academic Qualification
        </button>
      )}

      {(isAdding || editingId) && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-[#121212] p-6 sm:p-10 border border-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.5)] space-y-6"
        >
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
            <h3 className="text-xl font-semibold tracking-tight text-white">
              {editingId ? "Edit Qualification" : "Add Qualification"}
            </h3>
            <button type="button" onClick={resetForm} className="text-white/45 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2.5">
              <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60 block">
                Degree / Qualification Title
              </label>
              <input
                required
                placeholder="e.g. B.Sc. in Computer Science & Engineering"
                value={formData.degree}
                onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-white text-sm font-medium placeholder:text-white/25 focus:outline-none focus:border-[#3b82f6] transition-colors"
              />
            </div>

            <div className="space-y-2.5">
              <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60 block">
                Institution / University / Board
              </label>
              <input
                required
                placeholder="e.g. University of Dhaka"
                value={formData.institution}
                onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-white text-sm font-medium placeholder:text-white/25 focus:outline-none focus:border-[#3b82f6] transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2.5">
              <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60 block">
                Period / Years
              </label>
              <input
                required
                placeholder="e.g. 2020 - 2024"
                value={formData.period}
                onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-white text-sm font-medium placeholder:text-white/25 focus:outline-none focus:border-[#3b82f6] transition-colors"
              />
            </div>

            <div className="space-y-2.5">
              <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60 block">
                Display Order
              </label>
              <input
                type="number"
                value={formData.order}
                onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-white text-sm font-mono focus:outline-none focus:border-[#3b82f6] transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60 block">
              Description / Major / Achievements (Optional)
            </label>
            <textarea
              placeholder="e.g. Major in Human-Computer Interaction, Information Architecture, and System Engineering. Dean's Honor Roll."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full px-4 py-3.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-white text-sm leading-relaxed placeholder:text-white/25 focus:outline-none focus:border-[#3b82f6] transition-colors"
            />
          </div>

          <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-white/[0.08]">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white text-[#050505] font-semibold text-xs uppercase tracking-[0.16em] hover:bg-[#dbeafe] transition-all disabled:opacity-50"
            >
              <Check size={16} /> {loading ? "Saving..." : "Save Qualification"}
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
