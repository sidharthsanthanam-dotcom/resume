"use client";

import Link from "next/link";
import { useDatabase } from "@/context/DatabaseContext";
import { PlusCircle, Briefcase } from "lucide-react";

export default function JobsPage() {
  const { jobs, applications } = useDatabase();
  const applicants = applications;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold gradient-text pb-1">My Jobs</h1>
          <p className="text-gray-400 mt-2">Manage your active and closed job postings.</p>
        </div>
        <Link 
          href="/recruiter/jobs/create" 
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 px-6 rounded-xl transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] border border-indigo-500/50"
        >
          <PlusCircle className="w-5 h-5" />
          Post New Job
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {jobs.map(job => {
          const jobApps = applicants.filter(a => a.jobId === job.id);
          const shortlisted = jobApps.filter(a => a.status === "shortlisted");
          
          return (
            <div key={job.id} className="card-glass-hover card-glass rounded-2xl overflow-hidden flex flex-col group">
              <div className="p-6 border-b border-white/5 flex-1 relative">
                {/* subtle glow for active jobs */}
                {job.status === 'active' && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[40px] pointer-events-none rounded-full" />
                )}
                
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                    job.status === 'active' 
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                      : 'bg-white/10 text-gray-400 border-white/10'
                  }`}>
                    {job.status}
                  </span>
                  <span className="text-xs text-gray-500">{job.createdAt}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-100 line-clamp-1 mb-1 relative z-10 group-hover:text-indigo-300 transition-colors">{job.title}</h3>
                <p className="text-sm text-gray-400 relative z-10">{job.location} • {job.type}</p>
                
                <div className="flex flex-wrap gap-2 mt-5 relative z-10">
                  {job.requiredSkills.slice(0, 3).map(skill => (
                    <span key={skill} className="px-2 py-1 bg-white/5 border border-white/10 text-gray-300 rounded-md text-xs font-medium">
                      {skill}
                    </span>
                  ))}
                  {job.requiredSkills.length > 3 && (
                    <span className="px-2 py-1 bg-white/5 border border-white/10 text-gray-400 rounded-md text-xs font-medium">
                      +{job.requiredSkills.length - 3}
                    </span>
                  )}
                </div>
              </div>
              
              <div className="bg-white/[0.02] p-5 flex justify-between items-center border-b border-white/5">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-200">{jobApps.length}</p>
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mt-1">Applicants</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-indigo-400">{shortlisted.length}</p>
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mt-1">Shortlisted</p>
                </div>
              </div>
              
              <Link 
                href={`/recruiter/jobs/${job.id}`}
                className="w-full py-4 text-center text-sm font-bold text-indigo-400 hover:text-indigo-300 hover:bg-white/5 transition-colors"
              >
                Manage Applicants →
              </Link>
            </div>
          );
        })}
        {jobs.length === 0 && (
          <div className="col-span-full py-20 text-center border-2 border-dashed border-white/10 rounded-2xl bg-white/5">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 border border-white/10">
              <Briefcase className="w-8 h-8 text-gray-500" />
            </div>
            <h3 className="text-xl font-medium text-gray-300">No jobs posted</h3>
            <p className="text-gray-500 mt-2">Create your first job posting to start finding candidates.</p>
            <Link 
              href="/recruiter/jobs/create" 
              className="inline-block mt-6 bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-500 transition-colors shadow-[0_0_15px_rgba(99,102,241,0.2)]"
            >
              Post a Job
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
