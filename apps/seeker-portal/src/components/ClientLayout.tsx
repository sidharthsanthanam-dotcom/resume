"use client";

import Sidebar from "@/components/Sidebar";
import { ProfileProvider } from "@/context/ProfileContext";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProfileProvider>
      <Sidebar />
      <main className="flex-1 min-h-screen overflow-y-auto">{children}</main>
    </ProfileProvider>
  );
}
