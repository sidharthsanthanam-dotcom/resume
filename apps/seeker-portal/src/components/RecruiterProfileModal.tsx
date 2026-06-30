"use client";
import { SeekerProfile } from "@/context/DatabaseContext";

export default function RecruiterProfileModal({ seeker, onClose }: { seeker: SeekerProfile; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-300" onClick={onClose}>
      <div
        className="card-glass rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 p-8 border-b border-white/10 flex justify-between items-start sticky top-0 z-10 backdrop-blur-md">
          <div>
            <h2 className="text-3xl font-bold text-gray-100">{seeker.fullName}</h2>
            <p className="text-indigo-300 text-sm mt-1">{seeker.email} • {seeker.phone}</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:text-white transition-all text-gray-400 text-xl">
            ×
          </button>
        </div>

        <div className="p-8 space-y-10">
          {/* Grid Layout for Top Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Personal Info */}
            <div className="bg-white/5 rounded-xl p-6 border border-white/5">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Personal Details</h3>
              <div className="space-y-4">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-gray-500">Gender</span>
                  <span className="font-medium text-gray-200">{seeker.gender || 'Not specified'}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-gray-500">Date of Birth</span>
                  <span className="font-medium text-gray-200">{seeker.dateOfBirth || 'Not specified'}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-gray-500">Experience</span>
                  <span className="font-medium text-gray-200">{seeker.experienceYears || '0'} years</span>
                </div>
              </div>
            </div>

            {/* Academic Info */}
            <div className="bg-white/5 rounded-xl p-6 border border-white/5">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Academic Details</h3>
              <div className="space-y-4">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-gray-500">Degree</span>
                  <span className="font-medium text-gray-200">{seeker.degree} in {seeker.branch}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-gray-500">University</span>
                  <span className="font-medium text-gray-200">{seeker.university}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-gray-500">CGPA / Year</span>
                  <span className="font-medium text-gray-200">{seeker.cgpa} • {seeker.passoutYear}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Social Links</h3>
            <div className="flex gap-4">
              {seeker.linkedinUrl && (
                <a href={seeker.linkedinUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-[#0077b5]/10 text-[#0077b5] border border-[#0077b5]/30 rounded-xl text-sm font-medium hover:bg-[#0077b5]/20 transition-all">
                  🔗 LinkedIn
                </a>
              )}
              {seeker.githubUrl && (
                <a href={seeker.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-white/5 text-gray-300 border border-white/10 rounded-xl text-sm font-medium hover:bg-white/10 transition-all">
                  💻 GitHub
                </a>
              )}
              {!seeker.linkedinUrl && !seeker.githubUrl && <span className="text-gray-500 text-sm">No social links added</span>}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {seeker.skills.map((skill) => (
                <span key={skill} className="px-4 py-2 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded-xl text-sm font-medium">
                  {skill}
                </span>
              ))}
              {seeker.skills.length === 0 && <span className="text-gray-500 text-sm">No skills added</span>}
            </div>
          </div>

          {/* Experience */}
          {seeker.internships.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Experience & Internships</h3>
              <div className="space-y-4">
                {seeker.internships.map((intern, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-6">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-bold text-gray-200 text-lg">{intern.role}</h4>
                        <p className="text-indigo-400 text-sm">{intern.company}</p>
                      </div>
                      <span className="text-xs text-gray-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full">{intern.duration}</span>
                    </div>
                    <p className="text-gray-400 text-sm mt-4 leading-relaxed">{intern.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certificates */}
          {seeker.certificates.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Certificates</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {seeker.certificates.map((cert, i) => (
                  <div key={i} className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl p-4">
                    <div>
                      <p className="font-medium text-gray-200">{cert.name}</p>
                      <p className="text-gray-500 text-sm">{cert.issuer}</p>
                    </div>
                    <span className="text-xs text-gray-500 bg-black/20 px-2 py-1 rounded">{cert.year}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Resume */}
          <div className="pb-8">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Resume</h3>
            {seeker.resumeFileName ? (
              <div className="flex items-center gap-4 bg-indigo-500/5 border border-indigo-500/20 rounded-xl p-5">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                  <span className="text-2xl">📄</span>
                </div>
                <div className="flex-1">
                  <p className="text-base font-medium text-gray-200">{seeker.resumeFileName}</p>
                  <p className="text-sm text-gray-500">PDF Document</p>
                </div>
                {seeker.resumeBase64 && (
                  <a
                    href={seeker.resumeBase64}
                    download={seeker.resumeFileName}
                    className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-500 transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)]"
                  >
                    Download
                  </a>
                )}
              </div>
            ) : (
              <div className="bg-white/5 border border-white/10 border-dashed rounded-xl p-6 text-center">
                <p className="text-gray-500 text-sm">No resume uploaded</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
