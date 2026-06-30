"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDatabase } from "@/context/DatabaseContext";
import { LayoutDashboard, Briefcase, PlusCircle, Settings, LogOut, Users } from "lucide-react";

export default function RecruiterSidebar() {
  const pathname = usePathname();
  const { logoutRecruiter } = useDatabase();
  const isActive = (path: string) => {
    if (path === "/recruiter" && pathname === "/recruiter") return true;
    if (path !== "/recruiter" && pathname?.startsWith(path)) return true;
    return false;
  };

  const navItems = [
    { name: "Dashboard", href: "/recruiter", icon: LayoutDashboard },
    { name: "My Jobs", href: "/recruiter/jobs", icon: Briefcase },
    { name: "Post a Job", href: "/recruiter/jobs/create", icon: PlusCircle },
    { name: "Talent Pool", href: "/recruiter/seekers", icon: Users },
  ];

  return (
    <aside className="w-64 border-r border-white/10 bg-[#0F0F0F] p-6 flex flex-col h-screen shrink-0">
      <div className="mb-10">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent flex items-center gap-2">
          <Briefcase className="w-6 h-6 text-indigo-400" />
          TalentHub
        </h1>
        <p className="text-xs text-indigo-300 font-medium tracking-wide mt-1 uppercase">Recruiter Portal</p>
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
                  ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" 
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
        <Link 
          href="/recruiter/settings"
          className="flex items-center gap-3 p-3 rounded-lg font-medium text-gray-400 hover:bg-white/5 hover:text-gray-200 transition-all"
        >
          <Settings className="w-5 h-5" />
          Settings
        </Link>
        <button 
          onClick={logoutRecruiter}
          className="w-full flex items-center gap-3 p-3 rounded-lg font-medium text-red-400 hover:bg-red-400/10 transition-all"
        >
          <LogOut className="w-5 h-5" />
          Log Out
        </button>
      </div>
    </aside>
  );
}
