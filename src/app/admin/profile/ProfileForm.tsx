"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Upload, AlertCircle, ArrowDownToLine, Trash2, CheckCircle2, X, Image as ImageIcon, ExternalLink } from "lucide-react";

export default function ProfileForm({ initialData }: { initialData: any }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [pdfError, setPdfError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [resumeFileName, setResumeFileName] = useState("");
  const [uploadingLogo, setUploadingLogo] = useState(false);

  const [formData, setFormData] = useState({
    name: initialData.name || "",
    logoUrl: initialData.logoUrl || "/images/logo.png",
    headlineLine1: initialData.headlineLine1 || "",
    headlineLine2: initialData.headlineLine2 || "",
    shortBio: initialData.shortBio || "",
    email: initialData.email || "",
    aboutText: initialData.aboutText || "",
    resumeUrl: initialData.resumeUrl || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingLogo(true);
    const formPayload = new FormData();
    formPayload.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formPayload,
      });
      const data = await res.json();
      if (data.success && data.url) {
        setFormData((prev) => ({ ...prev, logoUrl: data.url }));
      } else {
        alert("Upload failed: " + (data.error || "Unknown error"));
      }
    } catch (err: any) {
      console.error(err);
      alert("Error uploading logo: " + (err?.message || err));
    } finally {
      setUploadingLogo(false);
    }
  };

  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setPdfError("Please upload a valid PDF file.");
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      setPdfError("File size is too large. Please upload a PDF under 20MB.");
      return;
    }

    setPdfError("");
    setSuccessMsg("");
    setUploadingPdf(true);
    setResumeFileName(file.name);

    const formPayload = new FormData();
    formPayload.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formPayload,
      });
      const data = await res.json();
      if (data.success && data.url) {
        setFormData((prev) => ({ ...prev, resumeUrl: data.url }));
        setSuccessMsg("PDF uploaded successfully! Click 'Save Profile' below to apply changes.");
      } else {
        // Fallback to FileReader if /api/upload fails
        console.warn("Upload API failed, falling back to FileReader Data URL:", data.error);
        const reader = new FileReader();
        reader.onload = () => {
          const base64Url = reader.result as string;
          setFormData((prev) => ({ ...prev, resumeUrl: base64Url }));
          setSuccessMsg("PDF loaded! Click 'Save Profile' below to apply changes.");
        };
        reader.onerror = () => {
          setPdfError("Could not read the PDF file.");
        };
        reader.readAsDataURL(file);
      }
    } catch (err: any) {
      console.warn("Upload error, attempting FileReader fallback:", err);
      try {
        const reader = new FileReader();
        reader.onload = () => {
          const base64Url = reader.result as string;
          setFormData((prev) => ({ ...prev, resumeUrl: base64Url }));
          setSuccessMsg("PDF loaded! Click 'Save Profile' below to apply changes.");
        };
        reader.onerror = () => {
          setPdfError("Could not read the PDF file.");
        };
        reader.readAsDataURL(file);
      } catch (fallbackErr: any) {
        setPdfError("An error occurred during PDF upload: " + (err?.message || err));
      }
    } finally {
      setUploadingPdf(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.resumeUrl && formData.resumeUrl.trim().startsWith("file:")) {
      alert("Invalid Resume URL: Local file paths (file://) cannot be viewed on the web. Please click 'Upload New PDF Resume' above to upload your PDF file.");
      return;
    }
    setLoading(true);
    setSuccessMsg("");

    try {
      const res = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccessMsg("Profile and Resume updated successfully!");
        router.refresh();
      } else {
        alert(data.error || "Failed to update profile");
      }
    } catch (error) {
      console.error(error);
      alert("Error saving profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8 rounded-2xl bg-[#121212] border border-white/10 p-6 sm:p-10 shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
    >
      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center gap-3 font-medium text-sm">
          <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Brand Logo Upload Section */}
      <div className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/[0.1] space-y-5">
        <div>
          <label className="text-xs font-semibold uppercase tracking-[0.2em] text-white flex items-center gap-2">
            <ImageIcon size={16} className="text-[#60a5fa]" />
            <span>Brand Logo (Image)</span>
          </label>
          <p className="text-xs text-white/45 mt-1">
            Displays in header &amp; footer navigation. Dark/black transparent logos auto-invert cleanly on the obsidian site.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-1">
          {/* Logo Visual Preview Box */}
          <div className="h-24 w-36 rounded-xl bg-[#161616] border border-white/15 flex items-center justify-center p-3 relative shrink-0">
            {formData.logoUrl ? (
              <div className="relative inline-flex items-center pr-2">
                <img
                  src={formData.logoUrl}
                  alt="Brand Logo Preview"
                  className="max-h-14 max-w-[96px] object-contain brightness-0 invert"
                />
                <span className="absolute -top-0.5 right-0 h-2 w-2 rounded-full bg-[#2563eb] shadow-[0_0_8px_rgba(37,99,235,0.85)]" />
              </div>
            ) : (
              <span className="text-xs font-mono text-white/30 uppercase">No Logo</span>
            )}
          </div>

          {/* Action buttons and URL input */}
          <div className="flex-1 space-y-4 w-full">
            <div className="flex flex-wrap items-center gap-3">
              <label className="px-5 py-2.5 rounded-full bg-white text-[#050505] hover:bg-[#dbeafe] text-xs font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer inline-flex items-center gap-2">
                <Upload size={14} />
                <span>{uploadingLogo ? "Uploading..." : "Upload New Logo"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  disabled={uploadingLogo}
                  className="hidden"
                />
              </label>

              {formData.logoUrl && (
                <button
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, logoUrl: "" }))}
                  className="px-4 py-2.5 rounded-full bg-red-500/10 text-red-400 hover:bg-red-500/20 text-xs font-semibold uppercase tracking-[0.14em] border border-red-500/30 transition-all inline-flex items-center gap-1.5"
                >
                  <X size={14} />
                  <span>Reset / Text Only</span>
                </button>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase tracking-wider text-white/45 block">
                Logo URL or Path
              </label>
              <input
                name="logoUrl"
                value={formData.logoUrl}
                onChange={handleChange}
                placeholder="/images/logo.png or image URL"
                className="w-full px-4 py-2.5 rounded-xl bg-[#121212] border border-white/15 text-xs font-mono text-white placeholder:text-white/25 focus:outline-none focus:border-[#3b82f6] transition-colors"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2.5">
          <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60 block">
            Display Name &amp; Hero Watermark
          </label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-white text-sm font-medium focus:outline-none focus:border-[#3b82f6] transition-colors"
          />
        </div>
        <div className="space-y-2.5">
          <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60 block">
            Contact Email
          </label>
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-white text-sm font-medium focus:outline-none focus:border-[#3b82f6] transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2.5">
          <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60 block">
            Hero Headline (Line 1 &mdash; Highlighted Badge)
          </label>
          <input
            name="headlineLine1"
            value={formData.headlineLine1}
            onChange={handleChange}
            required
            placeholder="Pretty is"
            className="w-full px-4 py-3.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-white text-sm font-medium focus:outline-none focus:border-[#3b82f6] transition-colors"
          />
        </div>
        <div className="space-y-2.5">
          <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60 block">
            Hero Headline (Line 2)
          </label>
          <input
            name="headlineLine2"
            value={formData.headlineLine2}
            onChange={handleChange}
            required
            placeholder="the easy part."
            className="w-full px-4 py-3.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-white text-sm font-medium focus:outline-none focus:border-[#3b82f6] transition-colors"
          />
        </div>
      </div>

      <div className="space-y-2.5">
        <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60 block">
          Intro Bio Statement (About Section Lead)
        </label>
        <textarea
          name="shortBio"
          value={formData.shortBio}
          onChange={handleChange}
          required
          rows={3}
          className="w-full px-4 py-3.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-white text-sm leading-relaxed focus:outline-none focus:border-[#3b82f6] transition-colors"
        />
      </div>

      <div className="space-y-2.5">
        <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60 block">
          Extended About Bio
        </label>
        <textarea
          name="aboutText"
          value={formData.aboutText}
          onChange={handleChange}
          required
          rows={6}
          className="w-full px-4 py-3.5 rounded-xl bg-[#0a0a0a] border border-white/15 text-white text-sm leading-relaxed focus:outline-none focus:border-[#3b82f6] transition-colors"
        />
      </div>

      {/* Resume Section with PDF File Upload */}
      <div className="space-y-5 p-6 rounded-2xl border border-white/[0.1] bg-[#0a0a0a]">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-white flex items-center gap-2">
              <FileText size={16} className="text-[#60a5fa]" />
              Resume / Curriculum Vitae (PDF)
            </label>
            <p className="text-xs text-white/45 mt-1">
              Upload your PDF resume. Visitors viewing or downloading Resume from your portfolio use this file.
            </p>
          </div>
        </div>

        {/* Upload Button & Trigger */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-1">
          <label className="cursor-pointer inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-full bg-[#2563eb] text-white font-semibold uppercase tracking-[0.14em] text-xs hover:bg-[#3b82f6] transition-colors shadow-[0_0_24px_rgba(37,99,235,0.35)]">
            <Upload size={15} />
            <span>{uploadingPdf ? "Loading PDF..." : "Upload New PDF Resume"}</span>
            <input
              type="file"
              accept="application/pdf,.pdf"
              onChange={handlePdfUpload}
              disabled={uploadingPdf}
              className="hidden"
            />
          </label>

          <span className="text-xs font-mono text-white/40 uppercase">
            PDF files only (Instant direct download)
          </span>
        </div>

        {pdfError && (
          <div className="text-xs font-medium text-red-400 flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/30">
            <AlertCircle size={14} />
            <span>{pdfError}</span>
          </div>
        )}

        {/* Current Active Resume File Status */}
        {formData.resumeUrl ? (
          <div className="p-4 rounded-xl bg-[#121212] border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2.5 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shrink-0">
                <FileText size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-white truncate">
                  Active Resume:{" "}
                  {formData.resumeUrl.startsWith("data:")
                    ? resumeFileName || "Uploaded PDF Resume"
                    : formData.resumeUrl.split("/").pop()}
                </p>
                <p className="text-[11px] font-mono text-white/45 truncate">
                  {formData.resumeUrl.startsWith("data:")
                    ? "Embedded PDF Document (Vercel Compatible)"
                    : formData.resumeUrl}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={
                  formData.resumeUrl.startsWith("data:")
                    ? formData.resumeUrl
                    : formData.resumeUrl || "/api/resume/view"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.06] text-white text-xs font-semibold uppercase tracking-wider hover:bg-white/[0.12] border border-white/15 transition-colors"
              >
                <ExternalLink size={13} />
                <span>Preview</span>
              </a>
              <a
                href={
                  formData.resumeUrl.startsWith("data:")
                    ? formData.resumeUrl
                    : formData.resumeUrl || "/api/resume/download"
                }
                download="Md_Shihabul_Islam_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-[#050505] text-xs font-semibold uppercase tracking-wider hover:bg-[#dbeafe] transition-colors"
              >
                <ArrowDownToLine size={13} />
                <span>Download</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setFormData((prev) => ({ ...prev, resumeUrl: "" }));
                  setResumeFileName("");
                }}
                className="p-2 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                title="Remove resume"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ) : (
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium">
            No resume uploaded yet. Click &quot;Upload New PDF Resume&quot; above to select your PDF file.
          </div>
        )}

        {/* Optional Manual URL Input */}
        <div className="pt-1 space-y-1.5">
          <label className="text-[11px] font-mono text-white/45 uppercase tracking-wider block">
            Manual File Path / URL:
          </label>
          <input
            name="resumeUrl"
            value={formData.resumeUrl}
            onChange={handleChange}
            placeholder="/uploads/... or https://..."
            className="w-full px-4 py-2.5 rounded-xl bg-[#121212] border border-white/15 font-mono text-xs text-white placeholder:text-white/25 focus:outline-none focus:border-[#3b82f6] transition-colors"
          />
          {formData.resumeUrl && formData.resumeUrl.trim().startsWith("file:") && (
            <p className="text-xs text-red-400 font-medium mt-1.5 p-2.5 rounded-xl bg-red-500/10 border border-red-500/30">
              Warning: Local &quot;file://&quot; paths cannot be accessed by website visitors online. Please click &quot;Upload New PDF Resume&quot; above to upload your PDF file.
            </p>
          )}
        </div>
      </div>

      <div className="pt-4 border-t border-white/[0.08] flex justify-end">
        <button
          type="submit"
          disabled={loading || uploadingPdf}
          className="px-8 py-3.5 rounded-full bg-white text-[#050505] font-semibold text-xs uppercase tracking-[0.16em] hover:bg-[#dbeafe] transition-all disabled:opacity-50 cursor-pointer"
        >
          {loading ? "Saving..." : "Save Profile"}
        </button>
      </div>
    </form>
  );
}
