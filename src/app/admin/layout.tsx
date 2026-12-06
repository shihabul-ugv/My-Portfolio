import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AdminSidebar } from "./components/AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col md:flex-row relative">
      {/* Subtle Top Cobalt Atmospheric Glow across Admin Workspace */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 h-[360px] z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 60% 0%, rgba(37,99,235,0.22) 0%, rgba(15,37,110,0.16) 45%, rgba(5,5,5,0) 85%)",
        }}
      />

      <AdminSidebar />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative z-10 min-w-0">
        {children}
      </main>
    </div>
  );
}
