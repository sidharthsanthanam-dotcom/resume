"use client";

import Link from "next/link";
import { useDatabase } from "@/context/DatabaseContext";
import { Users, Activity } from "lucide-react";

export default function AdminDashboard() {
  const { recruiters } = useDatabase();

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent pb-1">Admin Dashboard</h1>
        <p className="text-gray-400 mt-2">Platform overview and management.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card-glass p-6 rounded-2xl flex items-center gap-5 hover:border-red-500/30 transition-all">
          <div className="w-16 h-16 rounded-2xl bg-red-500/10 text-red-400 flex items-center justify-center border border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.1)]">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-1">Total Recruiters</p>
            <p className="text-3xl font-bold text-gray-100">{recruiters.length}</p>
          </div>
        </div>

        <div className="card-glass p-6 rounded-2xl flex items-center gap-5 hover:border-orange-500/30 transition-all">
          <div className="w-16 h-16 rounded-2xl bg-orange-500/10 text-orange-400 flex items-center justify-center border border-orange-500/20 shadow-[0_0_15px_rgba(249,115,22,0.1)]">
            <Activity className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-1">System Status</p>
            <p className="text-3xl font-bold text-emerald-400">Online</p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-100">Recent Recruiters</h2>
          <Link href="/admin/recruiters" className="text-sm font-medium text-red-400 hover:text-red-300 transition-colors">
            Manage All →
          </Link>
        </div>
        
        <div className="card-glass rounded-2xl overflow-hidden border border-white/10">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 text-gray-400 text-xs uppercase tracking-wider">
                <th className="p-4 font-semibold border-b border-white/5">Name</th>
                <th className="p-4 font-semibold border-b border-white/5">Email</th>
                <th className="p-4 font-semibold border-b border-white/5">Created At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {recruiters.slice(0, 5).map(recruiter => (
                <tr key={recruiter.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4 font-medium text-gray-200">{recruiter.name}</td>
                  <td className="p-4 text-gray-400">{recruiter.email}</td>
                  <td className="p-4 text-gray-400">{recruiter.createdAt}</td>
                </tr>
              ))}
              {recruiters.length === 0 && (
                <tr>
                  <td colSpan={3} className="p-8 text-center text-gray-500">
                    No recruiters added yet. <Link href="/admin/recruiters" className="text-red-400 hover:underline">Add one now.</Link>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
