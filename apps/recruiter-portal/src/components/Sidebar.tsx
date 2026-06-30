"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Briefcase, PlusCircle, Settings } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path || (path !== "/" && pathname?.startsWith(path));

  const navItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "My Jobs", href: "/jobs", icon: Briefcase },
    { name: "Post a Job", href: "/jobs/create", icon: PlusCircle },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-6 flex flex-col h-full shadow-sm">
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-indigo-700 flex items-center gap-2">
          <Briefcase className="w-6 h-6" />
          TalentHub
        </h1>
        <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">RECRUITER PORTAL</p>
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
                  ? "bg-indigo-50 text-indigo-700" 
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="pt-6 border-t border-gray-100 mt-auto">
        <Link 
          href="/settings"
          className="flex items-center gap-3 p-3 rounded-lg font-medium text-gray-600 hover:bg-gray-100 transition-all"
        >
          <Settings className="w-5 h-5" />
          Settings
        </Link>
      </div>
    </aside>
  );
}
