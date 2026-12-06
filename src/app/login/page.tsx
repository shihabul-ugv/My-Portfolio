"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Lock,
  ArrowLeft,
  ArrowUpRight,
  Eye,
  EyeOff,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await signIn("credentials", {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (res?.error) {
        setError("Invalid credentials. Please verify your email and password.");
        setLoading(false);
      } else {
        router.push("/admin");
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between p-5 sm:p-8 md:p-12 relative overflow-hidden">
      {/* Top Electric Cobalt Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[440px]"
        style={{
          background:
            "radial-gradient(ellipse 85% 70% at 50% 0%, rgba(37,99,235,0.34) 0%, rgba(15,37,110,0.28) 45%, rgba(5,5,5,0) 85%)",
        }}
      />

      {/* Top Bar */}
      <div className="max-w-[1320px] mx-auto w-full flex items-center justify-between relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/15 text-xs font-mono uppercase tracking-widest text-white/75 hover:text-white hover:border-white/40 transition-all"
        >
          <ArrowLeft size={14} />
          <span>Back to Portfolio</span>
        </Link>

        <div className="hidden sm:flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/50">
          <ShieldCheck size={15} className="text-[#60a5fa]" />
          <span>Encrypted CMS Session</span>
        </div>
      </div>

      {/* Main Center Editorial Login Card */}
      <div className="flex items-center justify-center my-auto py-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md rounded-[28px] bg-[#121212] border border-white/12 shadow-[0_32px_90px_rgba(0,0,0,0.85)] p-7 sm:p-10 relative overflow-hidden"
        >
          {/* Card Corner Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none -top-20 -right-20 absolute w-56 h-56 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(37,99,235,0.25) 0%, rgba(18,18,18,0) 72%)",
              filter: "blur(24px)",
            }}
          />

          {/* Card Header */}
          <div className="relative z-10 border-b border-white/10 pb-6 mb-7">
            <div className="flex items-center justify-between mb-5">
              <div className="relative inline-flex items-center pr-2">
                <img
                  src="/images/logo.png"
                  alt="Shihab Logo"
                  className="h-9 w-auto object-contain brightness-0 invert"
                />
                <span className="absolute -top-0.5 right-0 w-2 h-2 rounded-full bg-[#2563eb] shadow-[0_0_8px_#2563eb]" />
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2563eb]/15 border border-[#2563eb]/35 text-[10px] font-mono uppercase tracking-widest text-[#60a5fa]">
                <Lock size={11} /> Restricted
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Admin Studio
            </h1>
            <p className="text-sm text-white/55 mt-1.5">
              Sign in to manage projects, resume, experience, and skills.
            </p>
          </div>

          {/* Error Alert Box */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/35 text-rose-300 text-xs font-medium flex items-start gap-2.5"
            >
              <AlertCircle size={16} className="shrink-0 mt-0.5 text-rose-400" />
              <span>{error}</span>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
            <div className="space-y-2">
              <label className="block text-[11px] font-mono uppercase tracking-[0.18em] text-white/55">
                Authorized Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="shihabulislam.ugv@gmail.com"
                className="w-full px-4 py-3.5 rounded-xl bg-[#0a0a0a] text-white border border-white/15 placeholder:text-white/30 focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/30 transition-all text-sm sm:text-base"
                required
                autoComplete="email"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-[11px] font-mono uppercase tracking-[0.18em] text-white/55">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-4 py-3.5 pr-12 rounded-xl bg-[#0a0a0a] text-white border border-white/15 placeholder:text-white/30 focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/30 transition-all text-sm sm:text-base"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/45 hover:text-white p-1 transition-colors cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-6 rounded-full bg-white hover:bg-[#f0f0f0] text-[#050505] font-semibold text-sm tracking-tight transition-all flex items-center justify-center gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_12px_32px_rgba(37,99,235,0.3)] cursor-pointer"
              >
                <span>
                  {loading ? "Authenticating..." : "Sign In to Dashboard"}
                </span>
                {!loading && <ArrowUpRight size={17} />}
              </button>
            </div>
          </form>

          {/* Footer Note */}
          <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/40">
            <span>SHIHAB &bull; UX/UI Designer</span>
            <span>CMS Studio</span>
          </div>
        </motion.div>
      </div>

      <div className="max-w-[1320px] mx-auto w-full text-center text-[11px] font-mono text-white/35 uppercase tracking-widest relative z-10">
        Authorized administrative access only &bull; Protected portal
      </div>
    </div>
  );
}
