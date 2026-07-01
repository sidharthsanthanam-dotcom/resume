"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDatabase } from "@/context/DatabaseContext";
import {
  Home,
  User,
  Briefcase,
  ClipboardList,
  LogOut,
  Sparkles,
  X,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/jobs", label: "Browse Jobs", icon: Briefcase },
  { href: "/applications", label: "My Applications", icon: ClipboardList },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { profile, isProfileComplete, logout } = useDatabase();

  const initials = profile.fullName
    ? profile.fullName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "JS";

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside 
        className={`sidebar-glass flex flex-col h-screen fixed md:sticky top-0 z-50 w-[260px] transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-6 pb-4 border-b border-white/5">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-lg shadow-indigo-500/25">
              {initials}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-white truncate">
                {profile.fullName || "Job Seeker"}
              </p>
              <p className="text-xs text-slate-400 truncate">
                {profile.email || "Update your profile"}
              </p>
            </div>
          </div>
          {/* Mobile close button */}
          <button 
            onClick={onClose}
            className="md:hidden p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

      {/* Brand */}
      <div className="px-4 py-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          <span className="text-lg font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            JobSeeker Pro
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
                isActive
                  ? "bg-indigo-500/15 text-indigo-300 shadow-lg shadow-indigo-500/5"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-indigo-400 rounded-r-full" />
              )}
              <Icon
                className={`w-5 h-5 shrink-0 transition-colors ${
                  isActive ? "text-indigo-400" : "text-slate-500 group-hover:text-slate-300"
                }`}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Profile completion indicator */}
      <div className="px-4 pb-3">
        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
          <div className="flex justify-between text-xs mb-2">
            <span className="text-slate-400">Profile</span>
            <span className={isProfileComplete ? "text-emerald-400" : "text-amber-400"}>
              {isProfileComplete ? "Complete ✓" : "Incomplete"}
            </span>
          </div>
          <div className="w-full h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isProfileComplete
                  ? "bg-gradient-to-r from-emerald-400 to-emerald-500 w-full"
                  : "bg-gradient-to-r from-amber-400 to-orange-400 w-1/3"
              }`}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-3 pb-4 space-y-1 border-t border-white/5 pt-3">
        {!profile.passwordHash && (
          <Link
            href="/login"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-indigo-400 hover:text-white hover:bg-indigo-500/10 transition-all duration-200 w-full"
            onClick={onClose}
          >
            <LogOut className="w-5 h-5 shrink-0 rotate-180" />
            <span>Login to Saved</span>
          </Link>
        )}
        <button
          onClick={() => {
            logout();
            onClose?.();
          }}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 w-full"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          <span>{profile.passwordHash ? "Logout" : "Clear Session"}</span>
        </button>
      </div>
    </aside>
    </>
  );
}
