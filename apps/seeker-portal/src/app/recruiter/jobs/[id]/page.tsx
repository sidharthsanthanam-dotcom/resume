"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useDatabase } from "@/context/DatabaseContext";
import RecruiterProfileModal from "@/components/RecruiterProfileModal";

export default function JobDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { jobs, getApplicantsForJob, updateApplicantStatus } = useDatabase();
  
  const jobId = params.id as string;
  const job = jobs.find(j => j.id === jobId);
  const applicants = getApplicantsForJob(jobId);

  const [selectedSeeker, setSelectedSeeker] = useState<typeof applicants[0]["profile"] | null>(null);
  const [showScoreModal, setShowScoreModal] = useState<typeof applicants[0] | null>(null);

  if (!job) {
    return (
      <div className="text-center py-32 animate-in fade-in duration-500">
        <h2 className="text-3xl font-bold text-gray-200">Job not found</h2>
        <button onClick={() => router.push("/recruiter/jobs")} className="mt-6 text-indigo-400 hover:text-indigo-300 font-medium">
          ← Return to Jobs
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <button onClick={() => router.push("/recruiter/jobs")} className="text-sm font-medium text-gray-400 hover:text-indigo-400 mb-6 inline-flex items-center transition-colors">
          ← Back to Jobs
        </button>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-gray-100">{job.title}</h1>
            <p className="text-gray-400 mt-2 text-lg">{job.location} • {job.type} {job.salary && `• ${job.salary}`}</p>
          </div>
          <span className={`px-4 py-2 rounded-xl text-sm font-bold border shadow-sm ${
            job.status === 'active' 
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]' 
              : 'bg-white/10 text-gray-400 border-white/10'
          }`}>
            {job.status.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="card-glass rounded-2xl border border-white/10 overflow-hidden">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5 backdrop-blur-md">
              <h3 className="text-xl font-bold text-gray-100">Applicant Pool</h3>
              <span className="text-sm font-medium text-indigo-300 bg-indigo-500/10 px-3 py-1 rounded-lg border border-indigo-500/20">Sorted by AI Score</span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 text-gray-400 text-xs uppercase tracking-wider">
                    <th className="p-5 font-semibold border-b border-white/5">Candidate</th>
                    <th className="p-5 font-semibold border-b border-white/5">AI Score</th>
                    <th className="p-5 font-semibold border-b border-white/5">Status</th>
                    <th className="p-5 font-semibold border-b border-white/5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {applicants.map(app => (
                    <tr key={app.seekerId} className="hover:bg-white/5 transition-colors">
                      <td className="p-5">
                        <p className="font-bold text-gray-200">{app.profile.fullName}</p>
                        <p className="text-sm text-gray-500 mt-1">{app.profile.experienceYears}y exp • {app.profile.degree}</p>
                      </td>
                      <td className="p-5">
                        <div className="flex flex-col gap-2 cursor-pointer group" onClick={() => setShowScoreModal(app)}>
                          <div className="flex items-center gap-3">
                            <span className={`font-bold text-lg ${app.aiScore >= 80 ? 'text-emerald-400' : app.aiScore >= 60 ? 'text-amber-400' : 'text-red-400'}`}>
                              {app.aiScore}
                            </span>
                            <span className="text-xs text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">Details →</span>
                          </div>
                          <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full transition-all duration-1000 ${
                              app.aiScore >= 80 ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 
                              app.aiScore >= 60 ? 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]' : 
                              'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]'
                            }`} style={{ width: `${app.aiScore}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="p-5">
                        <select 
                          value={app.status}
                          onChange={(e) => updateApplicantStatus(app.seekerId, job.id, e.target.value as any)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border outline-none cursor-pointer appearance-none transition-colors ${
                            app.status === 'shortlisted' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                            app.status === 'interviewed' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' :
                            app.status === 'rejected' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                            'bg-blue-500/10 text-blue-400 border-blue-500/20'
                          }`}
                        >
                          <option value="applied" className="bg-[#1A1A1A] text-gray-200">Applied</option>
                          <option value="shortlisted" className="bg-[#1A1A1A] text-gray-200">Shortlisted</option>
                          <option value="interviewed" className="bg-[#1A1A1A] text-gray-200">Interviewed</option>
                          <option value="rejected" className="bg-[#1A1A1A] text-gray-200">Rejected</option>
                        </select>
                      </td>
                      <td className="p-5 text-right">
                        <button
                          onClick={() => setSelectedSeeker(app.profile)}
                          className="text-sm bg-white/5 border border-white/10 text-gray-300 px-5 py-2.5 rounded-xl hover:bg-white/10 hover:text-white transition-all font-medium"
                        >
                          Profile
                        </button>
                      </td>
                    </tr>
                  ))}
                  {applicants.length === 0 && (
                    <tr>
                      <td colSpan={4} className="p-10 text-center text-gray-500">
                        No applicants yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar details */}
        <div className="space-y-6">
          <div className="card-glass rounded-2xl p-6 border border-white/10 relative overflow-hidden">
            <div className="absolute top-[-50px] right-[-50px] w-32 h-32 bg-indigo-500/20 blur-[50px] rounded-full" />
            <h3 className="text-lg font-bold text-gray-100 mb-2 relative z-10">Scoring Criteria</h3>
            <p className="text-sm text-gray-400 mb-6 relative z-10">AI evaluation weights for this role.</p>
            <div className="space-y-3 relative z-10">
              {Object.entries(job.scoring).map(([key, weight]) => (
                <div key={key} className="flex justify-between items-center text-sm p-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="capitalize text-gray-300">{key.replace('Weight', '')}</span>
                  <span className="font-bold text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded">{weight}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card-glass rounded-2xl p-6 border border-white/10">
            <h3 className="text-lg font-bold text-gray-100 mb-4">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {job.requiredSkills.map(skill => (
                <span key={skill} className="px-3 py-1.5 bg-white/5 border border-white/10 text-gray-300 rounded-xl text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Profile Modal */}
      {selectedSeeker && (
        <RecruiterProfileModal seeker={selectedSeeker} onClose={() => setSelectedSeeker(null)} />
      )}

      {/* Score Breakdown Modal */}
      {showScoreModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300" onClick={() => setShowScoreModal(null)}>
          <div className="card-glass rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.5)] max-w-md w-full p-8 border border-white/10 relative overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 blur-[60px] rounded-full pointer-events-none" />
            
            <div className="flex justify-between items-start mb-8 relative z-10">
              <div>
                <h2 className="text-2xl font-bold text-gray-100">Score Breakdown</h2>
                <p className="text-indigo-300 text-sm mt-1">{showScoreModal.profile.fullName}</p>
              </div>
              <div className="bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-xl shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                {showScoreModal.aiScore}
              </div>
            </div>

            <div className="space-y-4 relative z-10">
              <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-gray-400 font-medium text-sm">Skills (out of {job.scoring.skillsWeight})</span>
                <span className="font-bold text-gray-200">{showScoreModal.scoreBreakdown.skills}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-gray-400 font-medium text-sm">Experience (out of {job.scoring.experienceWeight})</span>
                <span className="font-bold text-gray-200">{showScoreModal.scoreBreakdown.experience}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-gray-400 font-medium text-sm">Education (out of {job.scoring.educationWeight})</span>
                <span className="font-bold text-gray-200">{showScoreModal.scoreBreakdown.education}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-gray-400 font-medium text-sm">Certificates (out of {job.scoring.certificatesWeight})</span>
                <span className="font-bold text-gray-200">{showScoreModal.scoreBreakdown.certificates}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-gray-400 font-medium text-sm">Project Relevance (out of {job.scoring.projectWeight})</span>
                <span className="font-bold text-gray-200">{showScoreModal.scoreBreakdown.projectRelevance}</span>
              </div>
            </div>

            <button onClick={() => setShowScoreModal(null)} className="w-full mt-8 bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 py-3.5 rounded-xl font-bold hover:bg-indigo-600/30 transition-all relative z-10">
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
