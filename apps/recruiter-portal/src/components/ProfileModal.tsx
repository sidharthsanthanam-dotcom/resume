"use client";
import { SeekerProfile } from "@/context/RecruiterContext";
import { useState } from "react";

export default function ProfileModal({ seeker, onClose }: { seeker: SeekerProfile; onClose: () => void }) {
  const [isViewingResume, setIsViewingResume] = useState(false);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className={`bg-white rounded-2xl shadow-2xl ${isViewingResume ? 'max-w-5xl' : 'max-w-3xl'} w-full max-h-[90vh] overflow-y-auto transition-all duration-300`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-t-2xl flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold">{seeker.name}</h2>
            <p className="text-indigo-200 text-sm">{seeker.email} • {seeker.phone}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition text-lg">
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Personal Info */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Personal Details</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              <div><p className="text-gray-400">Gender</p><p className="font-medium text-gray-800">{seeker.gender}</p></div>
              <div><p className="text-gray-400">Date of Birth</p><p className="font-medium text-gray-800">{seeker.dateOfBirth}</p></div>
              <div><p className="text-gray-400">Experience</p><p className="font-medium text-gray-800">{seeker.experienceYears} years</p></div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Social Links</h3>
            <div className="flex gap-3">
              <a href={seeker.linkedinUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition">
                🔗 LinkedIn
              </a>
              <a href={seeker.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-800 rounded-lg text-sm font-medium hover:bg-gray-200 transition">
                💻 GitHub
              </a>
            </div>
          </div>

          {/* Academic */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Academic Details</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              <div><p className="text-gray-400">CGPA</p><p className="font-medium text-gray-800">{seeker.cgpa}</p></div>
              <div><p className="text-gray-400">Degree</p><p className="font-medium text-gray-800">{seeker.degree}</p></div>
              <div><p className="text-gray-400">Branch</p><p className="font-medium text-gray-800">{seeker.branch}</p></div>
              <div><p className="text-gray-400">University</p><p className="font-medium text-gray-800">{seeker.university}</p></div>
              <div><p className="text-gray-400">Passout Year</p><p className="font-medium text-gray-800">{seeker.passoutYear}</p></div>
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {seeker.skills.map((skill) => (
                <span key={skill} className="px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Certificates */}
          {seeker.certificates.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Certificates</h3>
              <div className="space-y-2">
                {seeker.certificates.map((cert, i) => (
                  <div key={i} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                    <div>
                      <p className="font-medium text-gray-800 text-sm">{cert.name}</p>
                      <p className="text-gray-500 text-xs">{cert.issuer}</p>
                    </div>
                    <span className="text-xs text-gray-400">{cert.year}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Internships */}
          {seeker.internships.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Internship / Experience</h3>
              <div className="space-y-3">
                {seeker.internships.map((intern, i) => (
                  <div key={i} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <p className="font-medium text-gray-800 text-sm">{intern.role}</p>
                        <p className="text-gray-500 text-xs">{intern.company}</p>
                      </div>
                      <span className="text-xs text-gray-400 bg-gray-200 px-2 py-0.5 rounded">{intern.duration}</span>
                    </div>
                    <p className="text-gray-600 text-xs mt-2">{intern.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Resume */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Resume</h3>
              {seeker.hasResume && isViewingResume && (
                <button 
                  onClick={() => setIsViewingResume(false)}
                  className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
                >
                  Close Viewer
                </button>
              )}
            </div>
            
            {seeker.hasResume ? (
              isViewingResume ? (
                <div className="border border-gray-200 rounded-lg overflow-hidden h-[600px] bg-gray-50">
                  <iframe 
                    src={`/dummy-resume.pdf#toolbar=0`} 
                    className="w-full h-full pointer-events-auto"
                    title={`${seeker.name}'s Resume`}
                  />
                </div>
              ) : (
                <div className="flex items-center gap-3 bg-indigo-50 rounded-lg p-4">
                  <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                    <span className="text-indigo-600 text-lg">📄</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">{seeker.resumeFileName}</p>
                    <p className="text-xs text-gray-500">PDF Document</p>
                  </div>
                  <button 
                    onClick={() => setIsViewingResume(true)}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition shadow-sm"
                  >
                    👁 View Resume
                  </button>
                </div>
              )
            ) : (
              <p className="text-gray-400 text-sm italic">No resume uploaded</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
