"use client";

import Sidebar from "@/components/Sidebar";
import { ProfileProvider } from "@/context/ProfileContext";
import { useState } from "react";
import { Menu } from "lucide-react";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <ProfileProvider>
      {/* Sidebar with mobile toggle state */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      
      <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        {/* Mobile Header (Visible only on md-) */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-white/5 bg-[#0A0A0A]/80 backdrop-blur-md sticky top-0 z-40">
          <div className="font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            JobSeeker Pro
          </div>
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -mr-2 text-slate-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </ProfileProvider>
  );
}
