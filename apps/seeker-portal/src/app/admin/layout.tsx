"use client";

import { usePathname } from "next/navigation";
import { useDatabase } from "@/context/DatabaseContext";
import AdminSidebar from "@/components/AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { isAdminLoggedIn } = useDatabase();

  // Don't wrap login page with sidebar
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  // Redirect to login if not authenticated
  if (!isAdminLoggedIn) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-[#0A0A0A]">
        <div className="text-center card-glass rounded-2xl p-10 border border-white/10 max-w-md animate-in fade-in duration-500">
          <div className="w-16 h-16 bg-red-500/10 rounded-2xl mx-auto flex items-center justify-center mb-6 border border-red-500/20">
            <span className="text-3xl">🔒</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Admin Access Required</h2>
          <p className="text-slate-400 mb-6">You need to log in to access the admin panel.</p>
          <a
            href="/admin/login"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-[0_0_20px_rgba(239,68,68,0.3)]"
          >
            Go to Login
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto h-screen p-8 bg-[#0A0A0A] relative">
        {/* Subtle glow effects in background */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-red-900/20 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-orange-900/20 blur-[120px] pointer-events-none" />
        
        <div className="relative z-10">
          {children}
        </div>
      </main>
    </div>
  );
}
