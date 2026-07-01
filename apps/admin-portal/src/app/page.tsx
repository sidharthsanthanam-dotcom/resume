'use client';
import { useState } from 'react';
import Link from 'next/link';

// Mock data for admin — all registered seekers on the platform
const mockRecruiters = [
  { id: 1, name: 'Google HR', email: 'hr@google.com', activeJobs: 5 },
  { id: 2, name: 'Stripe Recruiting', email: 'talent@stripe.com', activeJobs: 2 },
];

const mockSeekers = [
  {
    id: 1, name: 'Alice Johnson', email: 'alice@email.com', phone: '+91 9876543210',
    dateOfBirth: '1999-05-15', gender: 'Female',
    linkedinUrl: 'https://linkedin.com/in/alicejohnson',
    githubUrl: 'https://github.com/alicejohnson',
    cgpa: '9.2', degree: 'B.Tech', branch: 'Computer Science',
    university: 'IIT Delhi', passoutYear: '2023',
    skills: ['React', 'Node.js', 'TypeScript', 'Python', 'AWS'],
    certificates: [
      { name: 'AWS Solutions Architect', issuer: 'Amazon', year: '2023' },
      { name: 'React Advanced', issuer: 'Meta', year: '2022' },
    ],
    internships: [
      { company: 'Google', role: 'SWE Intern', duration: '3 months', description: 'Worked on internal tools using React and Go.' },
      { company: 'Microsoft', role: 'Backend Intern', duration: '6 months', description: 'Built microservices for Azure platform.' },
    ],
    experienceYears: '2', resumeFileName: 'alice_resume.pdf', hasResume: true,
    applications: 3, profileComplete: true,
  },
  {
    id: 2, name: 'Bob Smith', email: 'bob@email.com', phone: '+91 9123456780',
    dateOfBirth: '2000-08-22', gender: 'Male',
    linkedinUrl: 'https://linkedin.com/in/bobsmith',
    githubUrl: 'https://github.com/bobsmith',
    cgpa: '8.5', degree: 'MCA', branch: 'Software Engineering',
    university: 'NIT Trichy', passoutYear: '2024',
    skills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
    certificates: [
      { name: 'Google Cloud Associate', issuer: 'Google', year: '2024' },
    ],
    internships: [
      { company: 'Flipkart', role: 'Data Intern', duration: '4 months', description: 'Analyzed user behavior data pipelines.' },
    ],
    experienceYears: '1', resumeFileName: 'bob_resume.pdf', hasResume: true,
    applications: 2, profileComplete: true,
  },
  {
    id: 3, name: 'Charlie Davis', email: 'charlie@email.com', phone: '+91 9988776655',
    dateOfBirth: '2001-01-10', gender: 'Male',
    linkedinUrl: 'https://linkedin.com/in/charliedavis',
    githubUrl: 'https://github.com/charliedavis',
    cgpa: '7.8', degree: 'B.Tech', branch: 'IT',
    university: 'VIT Vellore', passoutYear: '2025',
    skills: ['Java', 'Spring Boot', 'MySQL'],
    certificates: [],
    internships: [
      { company: 'TCS', role: 'Developer Intern', duration: '2 months', description: 'Built REST APIs for internal CRM.' },
    ],
    experienceYears: '0', resumeFileName: '', hasResume: false,
    applications: 1, profileComplete: false,
  },
];

type Seeker = typeof mockSeekers[0];

function SeekerProfileModal({ seeker, onClose }: { seeker: Seeker; onClose: () => void }) {
  const [isViewingResume, setIsViewingResume] = useState(false);

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className={`bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl ${isViewingResume ? 'max-w-5xl' : 'max-w-3xl'} w-full max-h-[90vh] overflow-y-auto transition-all duration-300`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-t-2xl flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold">{seeker.name}</h2>
            <p className="text-indigo-200 text-sm">{seeker.email} • {seeker.phone}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              seeker.profileComplete ? 'bg-green-500/20 text-green-300' : 'bg-amber-500/20 text-amber-300'
            }`}>
              {seeker.profileComplete ? '✓ Complete' : '⚠ Incomplete'}
            </span>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition text-lg">
              ×
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Personal Info */}
          <div>
            <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">Personal Details</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              <div><p className="text-zinc-500">Gender</p><p className="font-medium text-zinc-200">{seeker.gender}</p></div>
              <div><p className="text-zinc-500">Date of Birth</p><p className="font-medium text-zinc-200">{seeker.dateOfBirth}</p></div>
              <div><p className="text-zinc-500">Experience</p><p className="font-medium text-zinc-200">{seeker.experienceYears} years</p></div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">Social Links</h3>
            <div className="flex gap-3">
              <a href={seeker.linkedinUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 text-blue-400 rounded-lg text-sm font-medium hover:bg-blue-500/20 transition border border-blue-500/20">
                🔗 LinkedIn
              </a>
              <a href={seeker.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-zinc-800 text-zinc-300 rounded-lg text-sm font-medium hover:bg-zinc-700 transition border border-zinc-700">
                💻 GitHub
              </a>
            </div>
          </div>

          {/* Academic */}
          <div>
            <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">Academic Details</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              <div><p className="text-zinc-500">CGPA</p><p className="font-medium text-zinc-200">{seeker.cgpa}</p></div>
              <div><p className="text-zinc-500">Degree</p><p className="font-medium text-zinc-200">{seeker.degree}</p></div>
              <div><p className="text-zinc-500">Branch</p><p className="font-medium text-zinc-200">{seeker.branch}</p></div>
              <div><p className="text-zinc-500">University</p><p className="font-medium text-zinc-200">{seeker.university}</p></div>
              <div><p className="text-zinc-500">Passout Year</p><p className="font-medium text-zinc-200">{seeker.passoutYear}</p></div>
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {seeker.skills.map((skill) => (
                <span key={skill} className="px-3 py-1.5 bg-indigo-500/15 text-indigo-300 rounded-lg text-sm font-medium border border-indigo-500/20">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Certificates */}
          {seeker.certificates.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">Certificates</h3>
              <div className="space-y-2">
                {seeker.certificates.map((cert, i) => (
                  <div key={i} className="flex items-center justify-between bg-zinc-800/50 rounded-lg p-3 border border-zinc-800">
                    <div>
                      <p className="font-medium text-zinc-200 text-sm">{cert.name}</p>
                      <p className="text-zinc-500 text-xs">{cert.issuer}</p>
                    </div>
                    <span className="text-xs text-zinc-500">{cert.year}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Internships */}
          {seeker.internships.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">Internship / Experience</h3>
              <div className="space-y-3">
                {seeker.internships.map((intern, i) => (
                  <div key={i} className="bg-zinc-800/50 rounded-lg p-4 border border-zinc-800">
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <p className="font-medium text-zinc-200 text-sm">{intern.role}</p>
                        <p className="text-zinc-500 text-xs">{intern.company}</p>
                      </div>
                      <span className="text-xs text-zinc-400 bg-zinc-800 px-2 py-0.5 rounded">{intern.duration}</span>
                    </div>
                    <p className="text-zinc-400 text-xs mt-2">{intern.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Resume */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Resume</h3>
              {seeker.hasResume && isViewingResume && (
                <button 
                  onClick={() => setIsViewingResume(false)}
                  className="text-sm text-indigo-400 hover:text-indigo-300 font-medium"
                >
                  Close Viewer
                </button>
              )}
            </div>
            
            {seeker.hasResume ? (
              isViewingResume ? (
                <div className="border border-zinc-800 rounded-lg overflow-hidden h-[600px] bg-zinc-950">
                  <iframe 
                    src={`/dummy-resume.pdf#toolbar=0`} 
                    className="w-full h-full pointer-events-auto"
                    title={`${seeker.name}'s Resume`}
                  />
                </div>
              ) : (
                <div className="flex items-center gap-3 bg-indigo-500/10 rounded-lg p-4 border border-indigo-500/20">
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                    <span className="text-indigo-400 text-lg">📄</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-zinc-200">{seeker.resumeFileName}</p>
                    <p className="text-xs text-zinc-500">PDF Document</p>
                  </div>
                  <button 
                    onClick={() => setIsViewingResume(true)}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-500 transition shadow-sm"
                  >
                    👁 View Resume
                  </button>
                </div>
              )
            ) : (
              <p className="text-zinc-500 text-sm italic">No resume uploaded</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'recruiters' | 'seekers'>('recruiters');
  const [selectedSeeker, setSelectedSeeker] = useState<Seeker | null>(null);

  return (
    <div className="min-h-screen bg-black text-white font-sans flex">
      {/* Sidebar */}
      <aside className="w-64 bg-zinc-950 border-r border-zinc-800 p-6">
        <h1 className="text-xl font-bold tracking-wider text-zinc-100 mb-10">ADMIN <span className="text-indigo-500">CONSOLE</span></h1>
        <nav className="space-y-2">
          <button
            onClick={() => setActiveTab('recruiters')}
            className={`block w-full text-left p-3 rounded-lg font-medium transition ${
              activeTab === 'recruiters' ? 'text-indigo-400 bg-indigo-500/10' : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800'
            }`}
          >
            Recruiters
          </button>
          <button
            onClick={() => setActiveTab('seekers')}
            className={`block w-full text-left p-3 rounded-lg font-medium transition ${
              activeTab === 'seekers' ? 'text-indigo-400 bg-indigo-500/10' : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800'
            }`}
          >
            Job Seekers
          </button>
          <Link href="#" className="block p-3 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 rounded-lg font-medium transition">Platform Analytics</Link>
          <Link href="#" className="block p-3 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 rounded-lg font-medium transition">Settings</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 bg-zinc-900/50 overflow-y-auto">
        {activeTab === 'recruiters' && (
          <>
            <div className="flex justify-between items-center mb-10">
              <div>
                <h2 className="text-3xl font-semibold">Recruiter Management</h2>
                <p className="text-zinc-400 mt-1">Manage platform access for enterprise clients.</p>
              </div>
              <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-md font-medium transition shadow-lg shadow-indigo-500/20">
                + Add New Recruiter
              </button>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 bg-zinc-950/50 text-xs uppercase tracking-wider text-zinc-500">
                    <th className="p-5 font-medium">Company / Name</th>
                    <th className="p-5 font-medium">Email Address</th>
                    <th className="p-5 font-medium">Active Jobs</th>
                    <th className="p-5 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  {mockRecruiters.map(r => (
                    <tr key={r.id} className="hover:bg-zinc-800/50 transition">
                      <td className="p-5 font-medium">{r.name}</td>
                      <td className="p-5 text-zinc-400">{r.email}</td>
                      <td className="p-5">
                        <span className="bg-zinc-800 text-zinc-300 py-1 px-3 rounded-full text-xs font-semibold">{r.activeJobs}</span>
                      </td>
                      <td className="p-5 text-right">
                        <button className="text-sm text-indigo-400 hover:text-indigo-300 font-medium">Revoke Access</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'seekers' && (
          <>
            <div className="flex justify-between items-center mb-10">
              <div>
                <h2 className="text-3xl font-semibold">Job Seekers</h2>
                <p className="text-zinc-400 mt-1">View all registered job seekers and their profiles.</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-zinc-500">{mockSeekers.length} seekers registered</span>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 bg-zinc-950/50 text-xs uppercase tracking-wider text-zinc-500">
                    <th className="p-5 font-medium">Name</th>
                    <th className="p-5 font-medium">Email</th>
                    <th className="p-5 font-medium">Degree</th>
                    <th className="p-5 font-medium">Skills</th>
                    <th className="p-5 font-medium">Profile</th>
                    <th className="p-5 font-medium">Resume</th>
                    <th className="p-5 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  {mockSeekers.map(seeker => (
                    <tr key={seeker.id} className="hover:bg-zinc-800/50 transition">
                      <td className="p-5 font-medium">{seeker.name}</td>
                      <td className="p-5 text-zinc-400">{seeker.email}</td>
                      <td className="p-5 text-zinc-400 text-sm">{seeker.degree} — {seeker.branch}</td>
                      <td className="p-5">
                        <div className="flex flex-wrap gap-1">
                          {seeker.skills.slice(0, 3).map(s => (
                            <span key={s} className="text-xs px-2 py-0.5 bg-indigo-500/15 text-indigo-300 rounded">
                              {s}
                            </span>
                          ))}
                          {seeker.skills.length > 3 && (
                            <span className="text-xs text-zinc-500">+{seeker.skills.length - 3}</span>
                          )}
                        </div>
                      </td>
                      <td className="p-5">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          seeker.profileComplete
                            ? 'bg-green-500/15 text-green-400'
                            : 'bg-amber-500/15 text-amber-400'
                        }`}>
                          {seeker.profileComplete ? '✓ Complete' : '⚠ Incomplete'}
                        </span>
                      </td>
                      <td className="p-5">
                        {seeker.hasResume ? (
                          <span className="text-xs text-emerald-400">📄 Uploaded</span>
                        ) : (
                          <span className="text-xs text-zinc-500 italic">None</span>
                        )}
                      </td>
                      <td className="p-5 text-right">
                        <button
                          onClick={() => setSelectedSeeker(seeker)}
                          className="text-sm text-indigo-400 hover:text-indigo-300 font-medium"
                        >
                          View Full Profile
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>

      {/* Profile Modal */}
      {selectedSeeker && (
        <SeekerProfileModal seeker={selectedSeeker} onClose={() => setSelectedSeeker(null)} />
      )}
    </div>
  );
}
