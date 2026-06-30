"use client";

import Link from "next/link";
import { useDatabase } from "@/context/DatabaseContext";
import {
  Briefcase,
  MapPin,
  Clock,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Building,
} from "lucide-react";
import { useState } from "react";

export default function JobsPage() {
  const { isProfileComplete, applyToJob, hasApplied, profile, jobs } = useDatabase();
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.requiredSkills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = typeFilter === "All" || job.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const handleApply = (jobId: string) => {
    applyToJob(jobId);
  };

  // Block if profile incomplete
  if (!isProfileComplete) {
    return (
      <div className="p-6 md:p-10 max-w-3xl mx-auto flex items-center justify-center min-h-[80vh]">
        <div className="card-glass rounded-2xl p-10 text-center space-y-5 w-full">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/15 flex items-center justify-center mx-auto">
            <AlertTriangle className="w-8 h-8 text-amber-400" />
          </div>
          <h2 className="text-2xl font-bold text-white">Complete Your Profile First</h2>
          <p className="text-slate-400 max-w-md mx-auto">
            All profile fields are mandatory. Please fill in your personal details, social links,
            academic information, skills, certificates, and experience before browsing jobs.
          </p>
          <Link
            href="/profile"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all shadow-lg shadow-indigo-500/20"
          >
            Go to Profile <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white">Browse Jobs</h1>
        <p className="text-slate-400 text-sm mt-1">
          Find the perfect opportunity that matches your skills
        </p>
      </div>

      {/* Search + Filter bar */}
      <div className="card-glass rounded-xl p-4 flex flex-col md:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, company, or skill..."
            className="w-full bg-white/[0.04] border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 input-glow"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-500" />
          {["All", "Full-time", "Internship"].map((type) => (
            <button
              key={type}
              onClick={() => setTypeFilter(type)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${typeFilter === type
                ? "bg-indigo-500/20 text-indigo-300"
                : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-slate-500">
        Showing {filteredJobs.length} of {jobs.length} jobs
      </p>

      {/* Job Cards */}
      <div className="space-y-4">
        {filteredJobs.map((job) => {
          const applied = hasApplied(job.id);
          return (
            <div
              key={job.id}
              className="card-glass rounded-xl p-6 card-glass-hover group"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-5">
                {/* Left: Icon */}
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                  <Building className="w-6 h-6 text-indigo-400" />
                </div>

                {/* Middle: Details */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-white group-hover:text-indigo-300 transition-colors">
                        {job.title}
                      </h3>
                      <p className="text-slate-400 text-sm">{job.company}</p>
                    </div>
                    <span className="bg-indigo-500/15 text-indigo-300 py-1 px-3 rounded-full text-xs font-semibold shrink-0 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Analyze Match
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-3.5 h-3.5" /> {job.type}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> Min {job.minExperience} yrs
                    </span>
                    <span className="font-medium text-emerald-400">{job.salary}</span>
                  </div>

                  <p className="text-sm text-slate-400/80 line-clamp-2">{job.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {job.requiredSkills.map((skill) => (
                      <span
                        key={skill}
                        className={`text-xs px-2.5 py-1 rounded-md ${profile.skills.some(
                          (s) => s.toLowerCase() === skill.toLowerCase()
                        )
                          ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/20"
                          : "bg-slate-700/50 text-slate-400"
                          }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="flex md:flex-col items-center gap-3 shrink-0">
                  {applied ? (
                    <span className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 text-sm font-medium">
                      <CheckCircle2 className="w-4 h-4" /> Applied
                    </span>
                  ) : (
                    <button
                      onClick={() => handleApply(job.id)}
                      className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 active:translate-y-px"
                    >
                      Apply Now
                    </button>
                  )}
                  <span className="text-xs text-slate-500">{job.createdAt}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredJobs.length === 0 && (
        <div className="card-glass rounded-xl p-12 text-center">
          <Search className="w-12 h-12 text-slate-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-300 mb-2">No jobs found</h3>
          <p className="text-slate-500 text-sm">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
