"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDatabase } from "@/context/DatabaseContext";
import { LayoutDashboard, Users, ShieldAlert, LogOut, UserCheck, User } from "lucide-react";

export default function AdminSidebar() {
  const pathname = usePathname();
  const { logoutAdmin } = useDatabase();

  const isActive = (path: string) => {
    if (path === "/admin" && pathname === "/admin") return true;
    if (path !== "/admin" && pathname?.startsWith(path)) return true;
    return false;
  };

  const navItems = [
    { name: "Overview", href: "/admin", icon: LayoutDashboard },
    { name: "Manage Recruiters", href: "/admin/recruiters", icon: Users },
    { name: "Job Seekers", href: "/admin/seekers", icon: UserCheck },
    { name: "Admin Profile", href: "/admin/profile", icon: User },
  ];

  return (
    <aside className="w-64 border-r border-white/10 bg-[#0F0F0F] p-6 flex flex-col h-screen shrink-0">
      <div className="mb-10">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent flex items-center gap-2">
          <ShieldAlert className="w-6 h-6 text-red-400" />
          TalentHub
        </h1>
        <p className="text-xs text-red-300 font-medium tracking-wide mt-1 uppercase">Admin Portal</p>
      </div>
      
      <nav className="space-y-2 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 p-3 rounded-lg font-medium transition-all ${
                active 
                  ? "bg-red-500/10 text-red-400 border border-red-500/20" 
                  : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="pt-6 border-t border-white/10 mt-auto space-y-2">
        <button 
          onClick={logoutAdmin}
          className="w-full flex items-center gap-3 p-3 rounded-lg font-medium text-red-400 hover:bg-red-400/10 transition-all"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
}
