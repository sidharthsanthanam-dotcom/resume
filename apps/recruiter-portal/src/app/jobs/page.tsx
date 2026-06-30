"use client";

import Link from "next/link";
import { useRecruiter } from "@/context/RecruiterContext";
import { PlusCircle } from "lucide-react";

export default function JobsPage() {
  const { jobs, applicants } = useRecruiter();

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">My Jobs</h1>
          <p className="text-gray-500 mt-1">Manage your active and closed job postings.</p>
        </div>
        <Link 
          href="/jobs/create" 
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-6 rounded-xl shadow-md transition"
        >
          <PlusCircle className="w-5 h-5" />
          Post New Job
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map(job => {
          const jobApps = applicants.filter(a => a.jobId === job.id);
          const shortlisted = jobApps.filter(a => a.status === "shortlisted");
          
          return (
            <div key={job.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition">
              <div className="p-6 border-b border-gray-100 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    job.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {job.status}
                  </span>
                  <span className="text-xs text-gray-400">{job.createdAt}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-800 line-clamp-1">{job.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{job.location} • {job.type}</p>
                
                <div className="flex flex-wrap gap-1 mt-4">
                  {job.requiredSkills.slice(0, 3).map(skill => (
                    <span key={skill} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                      {skill}
                    </span>
                  ))}
                  {job.requiredSkills.length > 3 && (
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded text-xs">
                      +{job.requiredSkills.length - 3}
                    </span>
                  )}
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 flex justify-between items-center border-b border-gray-100">
                <div className="text-center">
                  <p className="text-xl font-bold text-slate-800">{jobApps.length}</p>
                  <p className="text-xs font-medium text-gray-500">Applicants</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-indigo-600">{shortlisted.length}</p>
                  <p className="text-xs font-medium text-gray-500">Shortlisted</p>
                </div>
              </div>
              
              <Link 
                href={`/jobs/${job.id}`}
                className="w-full py-4 text-center text-sm font-bold text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 transition"
              >
                Manage Applicants
              </Link>
            </div>
          );
        })}
        {jobs.length === 0 && (
          <div className="col-span-full py-16 text-center border-2 border-dashed border-gray-200 rounded-xl bg-gray-50">
            <h3 className="text-lg font-medium text-slate-800">No jobs posted</h3>
            <p className="text-gray-500 mt-2">Create your first job posting to start finding candidates.</p>
            <Link 
              href="/jobs/create" 
              className="inline-block mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700"
            >
              Post a Job
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
