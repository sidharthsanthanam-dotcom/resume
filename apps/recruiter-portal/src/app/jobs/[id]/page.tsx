"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useRecruiter } from "@/context/RecruiterContext";
import ProfileModal from "@/components/ProfileModal";

export default function JobDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { jobs, getApplicantsForJob, updateApplicantStatus } = useRecruiter();
  
  const jobId = params.id as string;
  const job = jobs.find(j => j.id === jobId);
  const applicants = getApplicantsForJob(jobId);

  const [selectedSeeker, setSelectedSeeker] = useState<typeof applicants[0]["profile"] | null>(null);
  const [showScoreModal, setShowScoreModal] = useState<typeof applicants[0] | null>(null);

  if (!job) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-slate-800">Job not found</h2>
        <button onClick={() => router.push("/jobs")} className="mt-4 text-indigo-600 hover:underline">
          Return to Jobs
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <button onClick={() => router.push("/jobs")} className="text-sm font-medium text-gray-500 hover:text-indigo-600 mb-4 inline-block">
          ← Back to Jobs
        </button>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">{job.title}</h1>
            <p className="text-gray-500 mt-1">{job.location} • {job.type} • {job.salary || 'Salary not specified'}</p>
          </div>
          <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
            job.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'
          }`}>
            {job.status.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50/50">
              <h3 className="text-lg font-semibold text-slate-800">Applicant Pool</h3>
              <span className="text-sm font-medium text-gray-500">Sorted by AI Score</span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-sm uppercase tracking-wider">
                    <th className="p-4 font-semibold border-b border-gray-200">Name</th>
                    <th className="p-4 font-semibold border-b border-gray-200">AI Score</th>
                    <th className="p-4 font-semibold border-b border-gray-200">Status</th>
                    <th className="p-4 font-semibold border-b border-gray-200 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {applicants.map(app => (
                    <tr key={app.seekerId} className="hover:bg-gray-50 transition">
                      <td className="p-4 font-medium text-slate-800">
                        {app.profile.name}
                        <p className="text-xs text-gray-500 font-normal">{app.profile.experienceYears}y exp • {app.profile.degree}</p>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setShowScoreModal(app)}>
                          <span className={`font-bold ${app.aiScore >= 80 ? 'text-green-600' : app.aiScore >= 60 ? 'text-amber-600' : 'text-red-500'}`}>
                            {app.aiScore}/100
                          </span>
                          <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${app.aiScore >= 80 ? 'bg-green-500' : app.aiScore >= 60 ? 'bg-amber-500' : 'bg-red-400'}`} style={{ width: `${app.aiScore}%` }}></div>
                          </div>
                          <span className="text-xs text-indigo-600 opacity-0 group-hover:opacity-100 transition">View Breakdown</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <select 
                          value={app.status}
                          onChange={(e) => updateApplicantStatus(app.seekerId, job.id, e.target.value as any)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold border-none outline-none cursor-pointer ${
                            app.status === 'shortlisted' ? 'bg-green-100 text-green-700' : 
                            app.status === 'interviewed' ? 'bg-purple-100 text-purple-700' :
                            app.status === 'rejected' ? 'bg-red-100 text-red-700' :
                            'bg-blue-100 text-blue-700'
                          }`}
                        >
                          <option value="applied">Applied</option>
                          <option value="shortlisted">Shortlisted</option>
                          <option value="interviewed">Interviewed</option>
                          <option value="rejected">Rejected</option>
                        </select>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => setSelectedSeeker(app.profile)}
                          className="text-sm bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition font-medium"
                        >
                          View Profile
                        </button>
                      </td>
                    </tr>
                  ))}
                  {applicants.length === 0 && (
                    <tr>
                      <td colSpan={4} className="p-8 text-center text-gray-500">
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
          <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-100">
            <h3 className="text-indigo-800 font-bold mb-2">Scoring Criteria</h3>
            <p className="text-sm text-indigo-600/80 mb-4">How AI scores are calculated for this job.</p>
            <div className="space-y-2">
              {Object.entries(job.scoring).map(([key, weight]) => (
                <div key={key} className="flex justify-between items-center text-sm">
                  <span className="capitalize text-indigo-700">{key.replace('Weight', '')}</span>
                  <span className="font-bold text-indigo-900">{weight}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <h3 className="text-slate-800 font-bold mb-4">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {job.requiredSkills.map(skill => (
                <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Profile Modal */}
      {selectedSeeker && (
        <ProfileModal seeker={selectedSeeker} onClose={() => setSelectedSeeker(null)} />
      )}

      {/* Score Breakdown Modal */}
      {showScoreModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowScoreModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">AI Score Breakdown</h2>
                <p className="text-gray-500 text-sm mt-1">{showScoreModal.profile.name}</p>
              </div>
              <div className="bg-indigo-100 text-indigo-700 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg">
                {showScoreModal.aiScore}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-gray-600 font-medium text-sm">Skills ({job.scoring.skillsWeight} max)</span>
                <span className="font-bold text-slate-800">{showScoreModal.scoreBreakdown.skills}</span>
              </div>
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-gray-600 font-medium text-sm">Experience ({job.scoring.experienceWeight} max)</span>
                <span className="font-bold text-slate-800">{showScoreModal.scoreBreakdown.experience}</span>
              </div>
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-gray-600 font-medium text-sm">Education ({job.scoring.educationWeight} max)</span>
                <span className="font-bold text-slate-800">{showScoreModal.scoreBreakdown.education}</span>
              </div>
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-gray-600 font-medium text-sm">Certificates ({job.scoring.certificatesWeight} max)</span>
                <span className="font-bold text-slate-800">{showScoreModal.scoreBreakdown.certificates}</span>
              </div>
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-gray-600 font-medium text-sm">Project Relevance ({job.scoring.projectWeight} max)</span>
                <span className="font-bold text-slate-800">{showScoreModal.scoreBreakdown.projectRelevance}</span>
              </div>
            </div>

            <button onClick={() => setShowScoreModal(null)} className="w-full mt-8 bg-slate-900 text-white py-3 rounded-xl font-medium hover:bg-slate-800 transition">
              Close Breakdown
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
