"use client";

import Link from "next/link";
import { useDatabase } from "@/context/DatabaseContext";
import { Users, Briefcase, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const { jobs, applications } = useDatabase();
  const applicants = applications;
  
  const activeJobs = jobs.filter(j => j.status === "active").length;
  const totalApplicants = applicants.length;
  const shortlisted = applicants.filter(a => a.status === "shortlisted").length;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-4xl font-bold gradient-text pb-1">Dashboard</h1>
        <p className="text-gray-400 mt-2">Overview of your recruitment activities.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-glass p-6 rounded-2xl flex items-center gap-5 hover:border-indigo-500/30 transition-all">
          <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.1)]">
            <Briefcase className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-1">Active Jobs</p>
            <p className="text-3xl font-bold text-gray-100">{activeJobs}</p>
          </div>
        </div>

        <div className="card-glass p-6 rounded-2xl flex items-center gap-5 hover:border-blue-500/30 transition-all">
          <div className="w-16 h-16 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-1">Total Applicants</p>
            <p className="text-3xl font-bold text-gray-100">{totalApplicants}</p>
          </div>
        </div>

        <div className="card-glass p-6 rounded-2xl flex items-center gap-5 hover:border-green-500/30 transition-all">
          <div className="w-16 h-16 rounded-2xl bg-green-500/10 text-green-400 flex items-center justify-center border border-green-500/20 shadow-[0_0_15px_rgba(34,197,94,0.1)]">
            <TrendingUp className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-1">Shortlisted</p>
            <p className="text-3xl font-bold text-gray-100">{shortlisted}</p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-100">Recent Jobs</h2>
          <Link href="/recruiter/jobs" className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
            View All →
          </Link>
        </div>
        
        <div className="card-glass rounded-2xl overflow-hidden border border-white/10">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 text-gray-400 text-xs uppercase tracking-wider">
                <th className="p-4 font-semibold border-b border-white/5">Job Title</th>
                <th className="p-4 font-semibold border-b border-white/5">Type</th>
                <th className="p-4 font-semibold border-b border-white/5">Applicants</th>
                <th className="p-4 font-semibold border-b border-white/5">Status</th>
                <th className="p-4 font-semibold border-b border-white/5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {jobs.slice(0, 5).map(job => {
                const jobApps = applicants.filter(a => a.jobId === job.id);
                return (
                  <tr key={job.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 font-medium text-gray-200">{job.title}</td>
                    <td className="p-4 text-gray-400 text-sm">{job.type}</td>
                    <td className="p-4">
                      <span className="bg-white/10 text-gray-300 py-1 px-3 rounded-full text-xs font-semibold border border-white/10">
                        {jobApps.length}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                        job.status === 'active' 
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                          : 'bg-white/10 text-gray-400 border-white/10'
                      }`}>
                        {job.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <Link 
                        href={`/recruiter/jobs/${job.id}`}
                        className="text-sm bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 px-4 py-2 rounded-lg hover:bg-indigo-500/20 transition-all font-medium inline-block"
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                );
              })}
              {jobs.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-500">
                    No jobs posted yet. <Link href="/recruiter/jobs/create" className="text-indigo-400 hover:underline">Create one now.</Link>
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
