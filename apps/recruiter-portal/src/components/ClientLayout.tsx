import { RecruiterProvider } from "@/context/RecruiterContext";
import Sidebar from "./Sidebar";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <RecruiterProvider>
      <div className="flex h-screen bg-gray-50 text-slate-900 font-sans">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-8">{children}</main>
      </div>
    </RecruiterProvider>
  );
}
