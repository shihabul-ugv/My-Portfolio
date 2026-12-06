"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Image as ImageIcon,
  Upload,
  X,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

async function compressImageIfNeeded(file: File): Promise<File> {
  if (
    !file.type.startsWith("image/") ||
    file.type === "image/svg+xml" ||
    file.type === "image/gif"
  ) {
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
        const exportType =
          file.type === "image/png" ? "image/png" : "image/jpeg";
        canvas.toBlob(
          (blob) => {
            if (blob && blob.size < file.size) {
              const compressedFile = new File(
                [blob],
                file.name.replace(/\.[^/.]+$/, "") +
                  (exportType === "image/jpeg" ? ".jpg" : ".png"),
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

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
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
        setFormData((prev) => ({ ...prev, thumbnail: data.url }));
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
        alert(
          `Failed to create project: ${
            data.error || res.statusText || res.status
          }`
        );
      }
    } catch (error: any) {
      console.error(error);
      alert(`Error creating project: ${error?.message || error}`);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3.5 rounded-xl bg-[#0a0a0a] text-white border border-white/15 placeholder:text-white/30 focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#2563eb]/30 transition-all text-sm";
  const labelClass =
    "block text-[11px] font-mono uppercase tracking-[0.18em] text-white/55";

  return (
    <div className="max-w-6xl mx-auto p-6 sm:p-8 lg:p-10 space-y-10">
      <div className="space-y-1.5 border-b border-white/10 pb-7">
        <Link
          href="/admin/projects"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/55 hover:text-white transition mb-4"
        >
          <ArrowLeft size={15} /> Back to Projects
        </Link>

        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#2563eb]" />
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#60a5fa]">
            Case Study Creator
          </p>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
          New Project
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-8 rounded-2xl bg-[#121212] border border-white/10 p-6 sm:p-10 shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className={labelClass}>Project Title</label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="e.g. Acme App Redesign"
              className={inputClass}
            />
          </div>
          <div className="space-y-2">
            <label className={labelClass}>URL Slug</label>
            <input
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              required
              placeholder="e.g. acme-app-redesign"
              className={`${inputClass} font-mono`}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className={labelClass}>Short Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={3}
            placeholder="A concise summary of what this project achieved..."
            className={inputClass}
          />
        </div>

        {/* Cover Thumbnail Box */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#0a0a0a] border border-white/10 space-y-4">
          <div>
            <label className="text-sm font-medium text-white flex items-center gap-2">
              <ImageIcon size={17} className="text-[#60a5fa]" />
              <span>Project Cover / Thumbnail Image</span>
            </label>
            <p className="text-xs text-white/50 mt-1">
              Recommended Behance cover aspect ratio (808 &times; 632). Displayed on Homepage, Archive, and Case Study header.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-1">
            <div className="w-52 aspect-[808/632] rounded-xl bg-[#141414] border border-white/15 flex items-center justify-center relative shrink-0 overflow-hidden">
              {formData.thumbnail ? (
                <img
                  src={formData.thumbnail}
                  alt="Cover Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-white/30 gap-1">
                  <ImageIcon size={22} />
                  <span className="text-[11px] font-mono uppercase">
                    No Cover
                  </span>
                </div>
              )}
            </div>

            <div className="flex-1 space-y-3 w-full">
              <div className="flex flex-wrap items-center gap-3">
                <label className="px-5 py-2.5 rounded-full bg-white text-[#050505] hover:bg-[#f0f0f0] text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-2">
                  <Upload size={14} />
                  <span>
                    {uploading
                      ? "Compressing & Uploading..."
                      : formData.thumbnail
                      ? "Change Cover Image"
                      : "Upload Cover Image"}
                  </span>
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
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, thumbnail: "" }))
                    }
                    className="px-4 py-2.5 rounded-full border border-rose-500/35 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20 text-xs font-medium transition-all inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <X size={14} />
                    <span>Remove Cover</span>
                  </button>
                )}

                {uploadSuccess && (
                  <span className="text-xs font-medium text-emerald-400 inline-flex items-center gap-1">
                    <CheckCircle2 size={15} /> Cover uploaded!
                  </span>
                )}
              </div>

              <div className="space-y-1.5">
                <label className={labelClass}>Thumbnail URL or Path</label>
                <input
                  name="thumbnail"
                  value={formData.thumbnail}
                  onChange={handleChange}
                  placeholder="/uploads/... or https://..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#121212] border border-white/15 text-xs font-mono text-white/85 focus:outline-none focus:border-[#3b82f6]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className={labelClass}>External Link (optional)</label>
            <input
              name="externalLink"
              value={formData.externalLink}
              onChange={handleChange}
              placeholder="https://..."
              className={inputClass}
            />
          </div>
          <div className="space-y-2">
            <label className={labelClass}>Your Role (optional)</label>
            <input
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="UX/UI Designer"
              className={inputClass}
            />
          </div>
          <div className="space-y-2">
            <label className={labelClass}>Timeline (optional)</label>
            <input
              name="timeline"
              value={formData.timeline}
              onChange={handleChange}
              placeholder="2 Months (2026)"
              className={inputClass}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className={labelClass}>The Problem (optional)</label>
          <textarea
            name="problem"
            value={formData.problem}
            onChange={handleChange}
            rows={4}
            className={inputClass}
          />
        </div>

        <div className="space-y-2">
          <label className={labelClass}>The Solution (optional)</label>
          <textarea
            name="solution"
            value={formData.solution}
            onChange={handleChange}
            rows={4}
            className={inputClass}
          />
        </div>

        <div className="space-y-2">
          <label className={labelClass}>
            Full Case Study Content (Markdown)
          </label>
          <textarea
            name="caseStudy"
            value={formData.caseStudy}
            onChange={handleChange}
            rows={12}
            className={`${inputClass} font-mono text-[13px] leading-relaxed`}
          />
        </div>

        <label
          htmlFor="published"
          className="flex items-center gap-3.5 p-5 rounded-xl bg-[#0a0a0a] border border-white/15 cursor-pointer hover:border-[#2563eb]/50 transition-colors"
        >
          <input
            type="checkbox"
            id="published"
            name="published"
            checked={formData.published}
            onChange={handleChange}
            className="w-5 h-5 rounded accent-[#2563eb] cursor-pointer"
          />
          <span className="text-sm font-medium text-white">
            Publish this project publicly on Portfolio
          </span>
        </label>

        <div className="pt-4 flex justify-end gap-3">
          <Link
            href="/admin/projects"
            className="px-6 py-3.5 rounded-full border border-white/20 text-sm font-medium text-white/80 hover:text-white hover:border-white/45 transition-all"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading || uploading}
            className="px-8 py-3.5 rounded-full bg-white text-[#050505] text-sm font-semibold hover:bg-[#f0f0f0] hover:shadow-[0_12px_32px_rgba(37,99,235,0.28)] transition-all disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Creating..." : "Create Project"}
          </button>
        </div>
      </form>
    </div>
  );
}
