"use client";

import Link from "next/link";
import { useRecruiter } from "@/context/RecruiterContext";
import { Users, Briefcase, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const { jobs, applicants } = useRecruiter();
  
  const activeJobs = jobs.filter(j => j.status === "active").length;
  const totalApplicants = applicants.length;
  const shortlisted = applicants.filter(a => a.status === "shortlisted").length;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-gray-500 mt-1">Overview of your recruitment activities.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Briefcase className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Active Jobs</p>
            <p className="text-2xl font-bold text-slate-800">{activeJobs}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <Users className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Applicants</p>
            <p className="text-2xl font-bold text-slate-800">{totalApplicants}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
            <TrendingUp className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Shortlisted</p>
            <p className="text-2xl font-bold text-slate-800">{shortlisted}</p>
          </div>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-slate-800">Recent Jobs</h2>
          <Link href="/jobs" className="text-sm font-medium text-indigo-600 hover:text-indigo-800">
            View All
          </Link>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm uppercase tracking-wider">
                <th className="p-4 font-semibold border-b border-gray-200">Job Title</th>
                <th className="p-4 font-semibold border-b border-gray-200">Type</th>
                <th className="p-4 font-semibold border-b border-gray-200">Applicants</th>
                <th className="p-4 font-semibold border-b border-gray-200">Status</th>
                <th className="p-4 font-semibold border-b border-gray-200 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {jobs.slice(0, 5).map(job => {
                const jobApps = applicants.filter(a => a.jobId === job.id);
                return (
                  <tr key={job.id} className="hover:bg-gray-50 transition">
                    <td className="p-4 font-medium text-slate-800">{job.title}</td>
                    <td className="p-4 text-gray-600 text-sm">{job.type}</td>
                    <td className="p-4">
                      <span className="bg-gray-100 text-gray-700 py-1 px-3 rounded-full text-xs font-semibold">
                        {jobApps.length}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        job.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {job.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <Link 
                        href={`/jobs/${job.id}`}
                        className="text-sm bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg hover:bg-indigo-100 transition font-medium"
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
                    No jobs posted yet. <Link href="/jobs/create" className="text-indigo-600 hover:underline">Create one now.</Link>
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
