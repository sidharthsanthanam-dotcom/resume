"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useRecruiter, JobPost } from "@/context/RecruiterContext";

export default function CreateJobPage() {
  const { addJob } = useRecruiter();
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
    router.push("/jobs");
  };

  return (
    <div className="max-w-4xl mx-auto pb-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Post a New Job</h1>
        <p className="text-gray-500 mt-1">Fill out the details and set AI scoring criteria.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Details */}
        <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm space-y-6">
          <h2 className="text-xl font-bold text-slate-800 border-b pb-4">Job Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Job Title *</label>
              <input required type="text" value={job.title} onChange={e => setJob({...job, title: e.target.value})} className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="e.g. Frontend Developer" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location *</label>
              <input required type="text" value={job.location} onChange={e => setJob({...job, location: e.target.value})} className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="e.g. Bangalore, Remote" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Job Type *</label>
              <select value={job.type} onChange={e => setJob({...job, type: e.target.value as any})} className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-white">
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Salary / CTC</label>
              <input type="text" value={job.salary} onChange={e => setJob({...job, salary: e.target.value})} className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="e.g. ₹12-15 LPA" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Job Description *</label>
            <textarea required rows={5} value={job.description} onChange={e => setJob({...job, description: e.target.value})} className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Describe the responsibilities and requirements..." />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Experience (Years)</label>
              <input type="number" min={0} value={job.minExperience} onChange={e => setJob({...job, minExperience: Number(e.target.value)})} className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Minimum CGPA (Optional)</label>
              <input type="text" value={job.minCgpa} onChange={e => setJob({...job, minCgpa: e.target.value})} className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="e.g. 7.5" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Required Skills *</label>
            <div className="flex gap-2 mb-3">
              <input 
                type="text" 
                value={skillInput} 
                onChange={e => setSkillInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                className="flex-1 p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none" 
                placeholder="e.g. React" 
              />
              <button type="button" onClick={handleAddSkill} className="px-6 py-3 bg-indigo-50 text-indigo-700 font-medium rounded-lg hover:bg-indigo-100">Add</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {job.requiredSkills?.map(skill => (
                <span key={skill} className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium flex items-center gap-2">
                  {skill}
                  <button type="button" onClick={() => handleRemoveSkill(skill)} className="text-gray-400 hover:text-red-500">×</button>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Scoring Criteria */}
        <div className="bg-indigo-50/50 p-8 rounded-xl border border-indigo-100 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-slate-800">AI Scoring Configuration</h2>
            <p className="text-sm text-gray-500 mt-1">Assign weights to different profile aspects to calculate the AI Score out of 100.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(Object.keys(job.scoring!) as Array<keyof typeof job.scoring>).map(key => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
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
                  className="w-full p-3 rounded-lg border border-indigo-200 focus:ring-2 focus:ring-indigo-500 outline-none bg-white" 
                />
              </div>
            ))}
          </div>
          
          <div className={`p-4 rounded-lg flex justify-between items-center font-bold ${
            totalWeight === 100 ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-red-100 text-red-800 border border-red-200'
          }`}>
            <span>Total Weight:</span>
            <span>{totalWeight} / 100</span>
          </div>
          {totalWeight !== 100 && (
            <p className="text-sm text-red-600">The total weight must exactly equal 100.</p>
          )}
        </div>

        <div className="flex justify-end gap-4">
          <button type="button" onClick={() => router.back()} className="px-6 py-3 bg-white text-gray-700 font-medium rounded-xl border border-gray-300 hover:bg-gray-50 shadow-sm">
            Cancel
          </button>
          <button type="submit" disabled={totalWeight !== 100 || !job.title} className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition-all">
            Post Job & Start Scoring
          </button>
        </div>
      </form>
    </div>
  );
}
