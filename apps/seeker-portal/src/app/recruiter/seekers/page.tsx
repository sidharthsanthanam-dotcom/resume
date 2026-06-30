"use client";

import { useState } from "react";
import { useDatabase, type SeekerProfile } from "@/context/DatabaseContext";
import { Search, GraduationCap, Briefcase } from "lucide-react";
import RecruiterProfileModal from "@/components/RecruiterProfileModal";

export default function RecruiterSeekersPage() {
  const { seekers } = useDatabase();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSeeker, setSelectedSeeker] = useState<SeekerProfile | null>(null);

  // Filter out default empty profile if any, and apply search
  const filteredSeekers = seekers.filter(seeker => {
    if (!seeker.fullName) return false;
    
    const matchesSearch = 
      seeker.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      seeker.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      seeker.email.toLowerCase().includes(searchQuery.toLowerCase());
      
    return matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-white">Talent Pool</h1>
        <p className="text-slate-400 mt-1">
          Browse and discover all job seekers on the platform.
        </p>
      </div>

      <div className="card-glass rounded-xl p-4">
        <div className="relative">
          <Search className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, skills, or keywords..."
            className="w-full bg-white/[0.04] border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white placeholder-slate-500 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredSeekers.map((seeker) => (
          <div
            key={seeker.id}
            onClick={() => setSelectedSeeker(seeker)}
            className="card-glass rounded-xl p-6 card-glass-hover cursor-pointer group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center border border-indigo-500/30 shrink-0">
                <span className="text-lg font-bold text-indigo-300">
                  {seeker.fullName.charAt(0)}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-white group-hover:text-indigo-300 transition-colors truncate">
                  {seeker.fullName}
                </h3>
                <p className="text-slate-400 text-sm truncate">{seeker.email}</p>
                
                <div className="mt-3 space-y-1.5 text-xs text-slate-400">
                  {seeker.degree && (
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-3.5 h-3.5 text-indigo-400/70" />
                      <span className="truncate">{seeker.degree} in {seeker.branch}</span>
                    </div>
                  )}
                  {seeker.experienceYears && (
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-3.5 h-3.5 text-indigo-400/70" />
                      <span className="truncate">{seeker.experienceYears} Years Experience</span>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {seeker.skills.slice(0, 3).map((skill, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded border border-white/10 bg-white/5 text-[10px] text-slate-300">
                      {skill}
                    </span>
                  ))}
                  {seeker.skills.length > 3 && (
                    <span className="px-2 py-0.5 rounded border border-white/10 bg-white/5 text-[10px] text-slate-400">
                      +{seeker.skills.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {filteredSeekers.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-500 card-glass rounded-xl">
            No job seekers found matching your search.
          </div>
        )}
      </div>

      {selectedSeeker && (
        <RecruiterProfileModal seeker={selectedSeeker} onClose={() => setSelectedSeeker(null)} />
      )}
    </div>
  );
}
