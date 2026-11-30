"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Image as ImageIcon, Upload, X, CheckCircle2 } from "lucide-react";
import Link from "next/link";

async function compressImageIfNeeded(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || file.type === "image/svg+xml" || file.type === "image/gif") {
    return file;
  }
  if (file.size < 400 * 1024) {
    return file;
  }

  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 1920;
        const maxHeight = 1920;
        let { width, height } = img;

        if (width > maxWidth || height > maxHeight) {
          if (width > height) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(file);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const exportType = file.type === "image/png" ? "image/png" : "image/jpeg";
        canvas.toBlob(
          (blob) => {
            if (blob && blob.size < file.size) {
              const compressedFile = new File(
                [blob],
                file.name.replace(/\.[^/.]+$/, "") + (exportType === "image/jpeg" ? ".jpg" : ".png"),
                { type: exportType, lastModified: Date.now() }
              );
              resolve(compressedFile);
            } else {
              resolve(file);
            }
          },
          exportType,
          0.85
        );
      };
      img.onerror = () => resolve(file);
      img.src = e.target?.result as string;
    };
    reader.onerror = () => resolve(file);
    reader.readAsDataURL(file);
  });
}

export default function NewProject() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    description: "",
    thumbnail: "",
    role: "",
    timeline: "",
    problem: "",
    solution: "",
    externalLink: "",
    caseStudy: "",
    published: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = e.target as any;
    const { name, value, type, checked } = target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadSuccess(false);

    try {
      const processedFile = await compressImageIfNeeded(file);
      const formPayload = new FormData();
      formPayload.append("file", processedFile);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formPayload,
      });
      const data = await res.json();
      if (data.success && data.url) {
        setFormData(prev => ({ ...prev, thumbnail: data.url }));
        setUploadSuccess(true);
      } else {
        alert("Upload failed: " + (data.error || "Unknown error"));
      }
    } catch (error: any) {
      console.error(error);
      alert("Upload error: " + (error?.message || error));
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push("/admin/projects");
        router.refresh();
      } else {
        const data = await res.json().catch(() => ({}));
        alert(`Failed to create project: ${data.error || res.statusText || res.status}`);
      }
    } catch (error: any) {
      console.error(error);
      alert(`Error creating project: ${error?.message || error}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-8">
      <Link href="/admin/projects" className="inline-flex items-center gap-2 text-zinc-500 hover:text-black font-bold uppercase tracking-widest mb-10 transition">
        <ArrowLeft size={20} strokeWidth={3} /> Back to Projects
      </Link>
      
      <h1 className="text-4xl font-black uppercase tracking-tighter mb-12">New Project</h1>

      <form onSubmit={handleSubmit} className="space-y-8 bg-white p-10 border-4 border-zinc-900 shadow-[16px_16px_0px_0px_rgba(24,24,27,1)]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className="text-sm font-black uppercase tracking-widest text-zinc-900">Project Title</label>
            <input 
              name="title" 
              value={formData.title} 
              onChange={handleChange} 
              required
              placeholder="e.g. Acme App Redesign"
              className="w-full px-6 py-4 bg-transparent border-4 border-zinc-900 focus:outline-none focus:ring-4 focus:ring-blue-500 font-bold"
            />
          </div>
          <div className="space-y-3">
            <label className="text-sm font-black uppercase tracking-widest text-zinc-900">URL Slug</label>
            <input 
              name="slug" 
              value={formData.slug} 
              onChange={handleChange} 
              required
              placeholder="e.g. acme-app-redesign"
              className="w-full px-6 py-4 bg-transparent border-4 border-zinc-900 focus:outline-none focus:ring-4 focus:ring-blue-500 font-bold"
            />
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-sm font-black uppercase tracking-widest text-zinc-900">Short Description</label>
          <textarea 
            name="description" 
            value={formData.description} 
            onChange={handleChange} 
            required
            rows={3}
            placeholder="A short punchy summary of what this project achieved..."
            className="w-full px-6 py-4 bg-transparent border-4 border-zinc-900 focus:outline-none focus:ring-4 focus:ring-blue-500 font-bold"
          />
        </div>

        {/* Thumbnail / Cover Section with Visual Preview Box */}
        <div className="p-6 bg-[#f8f8f5] border-4 border-zinc-900 shadow-[6px_6px_0px_0px_rgba(24,24,27,1)] space-y-4">
          <div>
            <label className="text-sm font-black uppercase tracking-widest text-zinc-900 flex items-center gap-2">
              <ImageIcon size={18} className="text-blue-600" />
              <span>Project Cover / Thumbnail Image</span>
            </label>
            <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider mt-1">
              Main featured visual displayed on Homepage, All Projects catalog, and Case Study header
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-2">
            {/* Cover Visual Preview Box */}
            <div className="h-32 w-52 bg-white border-2 border-zinc-900 shadow-[4px_4px_0px_0px_rgba(24,24,27,1)] flex items-center justify-center p-1 relative shrink-0 overflow-hidden">
              {formData.thumbnail ? (
                <img 
                  src={formData.thumbnail} 
                  alt="Cover Preview" 
                  className="w-full h-full object-cover" 
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-zinc-400 gap-1">
                  <ImageIcon size={24} />
                  <span className="text-[11px] font-mono font-bold uppercase">No Cover</span>
                </div>
              )}
            </div>

            {/* Action buttons and URL input */}
            <div className="flex-1 space-y-3 w-full">
              <div className="flex flex-wrap items-center gap-3">
                <label className="px-5 py-3 bg-zinc-900 hover:bg-blue-600 text-white text-xs font-black uppercase tracking-widest border-2 border-zinc-900 shadow-[3px_3px_0px_0px_rgba(37,99,235,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer inline-flex items-center gap-2">
                  <Upload size={14} />
                  <span>{uploading ? "Compressing & Uploading..." : (formData.thumbnail ? "Change Cover Image" : "Upload Cover Image")}</span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleFileUpload} 
                    disabled={uploading} 
                    className="hidden" 
                  />
                </label>

                {formData.thumbnail && (
                  <button
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, thumbnail: "" }))}
                    className="px-4 py-3 bg-white text-red-600 hover:bg-red-50 text-xs font-black uppercase tracking-widest border-2 border-red-600 shadow-[3px_3px_0px_0px_rgba(220,38,38,1)] transition-all inline-flex items-center gap-1.5"
                  >
                    <X size={14} />
                    <span>Remove Cover</span>
                  </button>
                )}

                {uploadSuccess && (
                  <span className="text-xs font-bold text-emerald-600 inline-flex items-center gap-1">
                    <CheckCircle2 size={16} /> Cover uploaded!
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono font-bold uppercase text-zinc-500">
                  Thumbnail URL or Path
                </label>
                <input 
                  name="thumbnail" 
                  value={formData.thumbnail} 
                  onChange={handleChange} 
                  placeholder="/uploads/... or https://..."
                  className="w-full px-4 py-2.5 bg-white border-2 border-zinc-900 text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <label className="text-sm font-black uppercase tracking-widest text-zinc-900">External Link (optional)</label>
            <input 
              name="externalLink" 
              value={formData.externalLink} 
              onChange={handleChange} 
              placeholder="https://..."
              className="w-full px-6 py-4 bg-transparent border-4 border-zinc-900 focus:outline-none focus:ring-4 focus:ring-blue-500 font-bold"
            />
          </div>
          <div className="space-y-3">
            <label className="text-sm font-black uppercase tracking-widest text-zinc-900">Your Role (optional)</label>
            <input 
              name="role" 
              value={formData.role} 
              onChange={handleChange} 
              placeholder="Lead Product Designer"
              className="w-full px-6 py-4 bg-transparent border-4 border-zinc-900 focus:outline-none focus:ring-4 focus:ring-blue-500 font-bold"
            />
          </div>
          <div className="space-y-3">
            <label className="text-sm font-black uppercase tracking-widest text-zinc-900">Timeline (optional)</label>
            <input 
              name="timeline" 
              value={formData.timeline} 
              onChange={handleChange} 
              placeholder="3 Months (2026)"
              className="w-full px-6 py-4 bg-transparent border-4 border-zinc-900 focus:outline-none focus:ring-4 focus:ring-blue-500 font-bold"
            />
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-sm font-black uppercase tracking-widest text-zinc-900">The Problem (optional)</label>
          <textarea 
            name="problem" 
            value={formData.problem} 
            onChange={handleChange} 
            rows={4}
            className="w-full px-6 py-4 bg-transparent border-4 border-zinc-900 focus:outline-none focus:ring-4 focus:ring-blue-500 font-bold"
          />
        </div>

        <div className="space-y-3">
          <label className="text-sm font-black uppercase tracking-widest text-zinc-900">The Solution (optional)</label>
          <textarea 
            name="solution" 
            value={formData.solution} 
            onChange={handleChange} 
            rows={4}
            className="w-full px-6 py-4 bg-transparent border-4 border-zinc-900 focus:outline-none focus:ring-4 focus:ring-blue-500 font-bold"
          />
        </div>

        <div className="space-y-3">
          <label className="text-sm font-black uppercase tracking-widest text-zinc-900">Full Case Study Content (Markdown)</label>
          <textarea 
            name="caseStudy" 
            value={formData.caseStudy} 
            onChange={handleChange} 
            rows={12}
            className="w-full px-6 py-4 bg-transparent border-4 border-zinc-900 focus:outline-none focus:ring-4 focus:ring-blue-500 font-mono text-sm font-medium"
          />
        </div>

        <div className="flex items-center gap-4 bg-zinc-100 p-6 border-4 border-zinc-900">
          <input 
            type="checkbox" 
            id="published" 
            name="published" 
            checked={formData.published} 
            onChange={handleChange} 
            className="w-6 h-6 border-4 border-zinc-900 text-blue-600 focus:ring-blue-500"
          />
          <label htmlFor="published" className="text-lg font-black uppercase tracking-widest cursor-pointer">
            Publish this project publicly
          </label>
        </div>

        <div className="pt-8 flex justify-end">
          <button 
            type="submit" 
            disabled={loading || uploading}
            className="px-10 py-5 bg-zinc-900 text-white font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-transform disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Project"}
          </button>
        </div>
      </form>
    </div>
  );
}
