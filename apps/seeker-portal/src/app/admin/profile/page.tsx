"use client";

import { useState } from "react";
import { useDatabase } from "@/context/DatabaseContext";
import { Save, ShieldCheck, KeyRound, User } from "lucide-react";

export default function AdminProfilePage() {
  const { adminAccount, updateAdmin } = useDatabase();
  const [username, setUsername] = useState(adminAccount.username);
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaved(false);

    // Validate current password
    if (currentPass !== adminAccount.passwordHash) {
      setError("Current password is incorrect.");
      return;
    }

    if (newPass && newPass !== confirmPass) {
      setError("New passwords do not match.");
      return;
    }

    const updates: any = {};
    if (username !== adminAccount.username) updates.username = username;
    if (newPass) updates.passwordHash = newPass;

    if (Object.keys(updates).length > 0) {
      updateAdmin(updates);
      setSaved(true);
      setCurrentPass("");
      setNewPass("");
      setConfirmPass("");
      setTimeout(() => setSaved(false), 3000);
    } else {
      setError("No changes to save.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-white">Admin Profile</h1>
        <p className="text-slate-400 mt-1">
          Update your admin credentials below.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Current Credentials */}
        <div className="card-glass rounded-xl p-6 border border-white/10 space-y-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center border border-red-500/20">
              <User className="w-5 h-5 text-red-400" />
            </div>
            <h2 className="text-lg font-semibold text-white">Account Details</h2>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none transition-all"
            />
          </div>
        </div>

        {/* Change Password */}
        <div className="card-glass rounded-xl p-6 border border-white/10 space-y-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20">
              <KeyRound className="w-5 h-5 text-orange-400" />
            </div>
            <h2 className="text-lg font-semibold text-white">Change Password</h2>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Current Password *</label>
            <input
              type="password"
              required
              value={currentPass}
              onChange={e => setCurrentPass(e.target.value)}
              className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none transition-all"
              placeholder="Enter current password"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">New Password</label>
            <input
              type="password"
              value={newPass}
              onChange={e => setNewPass(e.target.value)}
              className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none transition-all"
              placeholder="Leave blank to keep current"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Confirm New Password</label>
            <input
              type="password"
              value={confirmPass}
              onChange={e => setConfirmPass(e.target.value)}
              className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none transition-all"
              placeholder="Re-enter new password"
            />
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        {saved && (
          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm text-center flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4" /> Credentials updated successfully!
          </div>
        )}

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold py-3.5 rounded-xl transition-all shadow-[0_0_20px_rgba(239,68,68,0.3)]"
        >
          <Save className="w-5 h-5" />
          Save Changes
        </button>
      </form>
    </div>
  );
}
