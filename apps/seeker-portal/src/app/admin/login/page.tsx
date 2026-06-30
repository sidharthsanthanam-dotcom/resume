"use client";

import { useState } from "react";
import { useDatabase } from "@/context/DatabaseContext";
import { ShieldAlert, LogIn } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const { loginAdmin } = useDatabase();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const success = loginAdmin(username, password);
    if (success) {
      router.push("/admin");
    } else {
      setError("Invalid username or password.");
    }
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-[#0A0A0A] relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-red-900/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-orange-900/20 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md p-8 card-glass rounded-3xl relative z-10 border border-white/10 shadow-2xl shadow-red-500/10 animate-in fade-in zoom-in duration-500">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-red-500/10 rounded-2xl mx-auto flex items-center justify-center mb-4 border border-red-500/20">
            <ShieldAlert className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
            Admin Login
          </h1>
          <p className="text-slate-400 text-sm mt-2">
            Secure access to the admin panel.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={e => setUsername(e.target.value)}
              className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none transition-all"
              placeholder="admin"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none transition-all"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold py-3.5 rounded-xl transition-all shadow-[0_0_20px_rgba(239,68,68,0.3)]"
          >
            <LogIn className="w-5 h-5" />
            Access Admin Panel
          </button>
        </form>
      </div>
    </div>
  );
}
