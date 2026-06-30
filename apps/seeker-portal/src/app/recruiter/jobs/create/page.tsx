"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDatabase, type JobPost } from "@/context/DatabaseContext";

export default function CreateJobPage() {
  const { addJob } = useDatabase();
  const router = useRouter();

  const [job, setJob] = useState<Partial<JobPost>>({
    title: "", company: "My Company", description: "", location: "",
    type: "Full-time", requiredSkills: [], minExperience: 0,
    minCgpa: "", salary: "",
    scoring: {
      skillsWeight: 40,
      experienceWeight: 20,
      educationWeight: 20,
      certificatesWeight: 10,
      projectWeight: 10,
    }
  });

  const [skillInput, setSkillInput] = useState("");

  const handleAddSkill = () => {
    const trimmed = skillInput.trim();
    if (trimmed && !job.requiredSkills?.includes(trimmed)) {
      setJob(prev => ({ ...prev, requiredSkills: [...(prev.requiredSkills || []), trimmed] }));
    }
    setSkillInput("");
  };

  const handleRemoveSkill = (skill: string) => {
    setJob(prev => ({ ...prev, requiredSkills: prev.requiredSkills?.filter(s => s !== skill) }));
  };

  const totalWeight = Object.values(job.scoring!).reduce((a, b) => a + b, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (totalWeight !== 100) {
      alert("Total scoring weight must equal 100.");
      return;
    }

    const newJob: JobPost = {
      ...job as JobPost,
      id: `job-${Date.now()}`,
      status: "active",
      createdAt: new Date().toISOString().split("T")[0],
    };

    addJob(newJob);
    router.push("/recruiter/jobs");
  };

  return (
    <div className="max-w-4xl mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-4xl font-bold gradient-text pb-1">Post a New Job</h1>
        <p className="text-gray-400 mt-2">Fill out the details and set AI scoring criteria.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Details */}
        <div className="card-glass p-8 rounded-2xl space-y-6">
          <h2 className="text-2xl font-bold text-gray-100 border-b border-white/10 pb-4">Job Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Job Title *</label>
              <input required type="text" value={job.title} onChange={e => setJob({...job, title: e.target.value})} className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 input-glow outline-none" placeholder="e.g. Frontend Developer" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Location *</label>
              <input required type="text" value={job.location} onChange={e => setJob({...job, location: e.target.value})} className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 input-glow outline-none" placeholder="e.g. Bangalore, Remote" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Job Type *</label>
              <select value={job.type} onChange={e => setJob({...job, type: e.target.value as any})} className="w-full p-3 rounded-xl bg-[#1A1A1A] border border-white/10 text-white input-glow outline-none">
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Salary / CTC</label>
              <input type="text" value={job.salary} onChange={e => setJob({...job, salary: e.target.value})} className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 input-glow outline-none" placeholder="e.g. ₹12-15 LPA" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Job Description *</label>
            <textarea required rows={5} value={job.description} onChange={e => setJob({...job, description: e.target.value})} className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 input-glow outline-none resize-y" placeholder="Describe the responsibilities and requirements..." />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Minimum Experience (Years)</label>
              <input type="number" min={0} value={job.minExperience} onChange={e => setJob({...job, minExperience: Number(e.target.value)})} className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white input-glow outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Minimum CGPA (Optional)</label>
              <input type="text" value={job.minCgpa} onChange={e => setJob({...job, minCgpa: e.target.value})} className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 input-glow outline-none" placeholder="e.g. 7.5" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Required Skills *</label>
            <div className="flex gap-2 mb-3">
              <input 
                type="text" 
                value={skillInput} 
                onChange={e => setSkillInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                className="flex-1 p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 input-glow outline-none" 
                placeholder="e.g. React" 
              />
              <button type="button" onClick={handleAddSkill} className="px-6 py-3 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-medium rounded-xl hover:bg-indigo-500/30 transition-all">Add</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {job.requiredSkills?.map(skill => (
                <span key={skill} className="px-3 py-1.5 bg-white/10 border border-white/10 text-gray-200 rounded-lg text-sm font-medium flex items-center gap-2">
                  {skill}
                  <button type="button" onClick={() => handleRemoveSkill(skill)} className="text-gray-400 hover:text-red-400 transition-colors">×</button>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Scoring Criteria */}
        <div className="bg-indigo-900/10 p-8 rounded-2xl border border-indigo-500/20 space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-gray-100">AI Scoring Configuration</h2>
            <p className="text-sm text-indigo-200/60 mt-1">Assign weights to different profile aspects to calculate the AI Score out of 100.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
            {(Object.keys(job.scoring!) as Array<keyof NonNullable<typeof job.scoring>>).map(key => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-300 mb-2 capitalize">
                  {key.replace("Weight", "")} Weight (%)
                </label>
                <input 
                  type="number" 
                  min={0} max={100}
                  value={job.scoring![key]}
                  onChange={e => setJob({
                    ...job, 
                    scoring: { ...job.scoring!, [key]: Number(e.target.value) }
                  })}
                  className="w-full p-3 rounded-xl bg-white/5 border border-indigo-500/30 text-white input-glow outline-none" 
                />
              </div>
            ))}
          </div>
          
          <div className={`p-5 rounded-xl flex justify-between items-center font-bold border relative z-10 transition-all ${
            totalWeight === 100 
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)]' 
              : 'bg-red-500/10 text-red-400 border-red-500/30'
          }`}>
            <span>Total Weight:</span>
            <span>{totalWeight} / 100</span>
          </div>
          {totalWeight !== 100 && (
            <p className="text-sm text-red-400 relative z-10 animate-pulse">The total weight must exactly equal 100.</p>
          )}
        </div>

        <div className="flex justify-end gap-4">
          <button type="button" onClick={() => router.back()} className="px-6 py-3 bg-white/5 text-gray-300 font-medium rounded-xl border border-white/10 hover:bg-white/10 transition-all">
            Cancel
          </button>
          <button type="submit" disabled={totalWeight !== 100 || !job.title} className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all">
            Post Job & Start Scoring
          </button>
        </div>
      </form>
    </div>
  );
}
