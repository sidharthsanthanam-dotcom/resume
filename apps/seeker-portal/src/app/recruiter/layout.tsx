"use client";

import RecruiterSidebar from "@/components/RecruiterSidebar";
import { useDatabase } from "@/context/DatabaseContext";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RecruiterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { currentRecruiter } = useDatabase();
  const pathname = usePathname();
  const router = useRouter();

  // Redirect to login if not authenticated, unless already on the login page
  useEffect(() => {
    if (!currentRecruiter && pathname !== "/recruiter/login") {
      router.push("/recruiter/login");
    }
  }, [currentRecruiter, pathname, router]);

  if (pathname === "/recruiter/login") {
    return <>{children}</>;
  }

  if (!currentRecruiter) {
    return null; // prevent flash of protected content
  }

  return (
    <div className="flex w-full">
      <RecruiterSidebar />
      <main className="flex-1 overflow-y-auto h-screen p-8 bg-[#0A0A0A] relative">
        {/* Subtle glow effects in background */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-900/20 blur-[120px] pointer-events-none" />
        
        <div className="relative z-10">
          {children}
        </div>
      </main>
    </div>
  );
}
