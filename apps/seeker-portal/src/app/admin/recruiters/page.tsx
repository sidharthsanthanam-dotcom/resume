"use client";

import { useState } from "react";
import { useDatabase } from "@/context/DatabaseContext";
import { Trash2, UserPlus, Eye, EyeOff, Users } from "lucide-react";

export default function ManageRecruitersPage() {
  const { recruiters, addRecruiter, deleteRecruiter } = useDatabase();
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) return;
    
    addRecruiter({ name, email, passwordHash: password });
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent pb-1">Manage Recruiters</h1>
        <p className="text-gray-400 mt-2">Create and manage recruiter accounts for the platform.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Add Recruiter Form */}
        <div className="lg:col-span-1">
          <div className="card-glass p-6 rounded-2xl border border-white/10 sticky top-8">
            <h2 className="text-xl font-bold text-gray-100 mb-6 flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-red-400" />
              Add New Recruiter
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Company / Name</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={e => setName(e.target.value)}
                  required 
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none transition-all" 
                  placeholder="e.g. Acme Corp" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)}
                  required 
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none transition-all" 
                  placeholder="e.g. hr@acme.com" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Assign Password</label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    value={password} 
                    onChange={e => setPassword(e.target.value)}
                    required 
                    className="w-full p-3 pr-10 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none transition-all" 
                    placeholder="Enter assigned password" 
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-xs text-red-400/80 mt-2">The recruiter must use this password to log in.</p>
              </div>
              
              <button 
                type="submit" 
                className="w-full mt-4 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold py-3 px-4 rounded-xl hover:from-red-500 hover:to-orange-500 shadow-[0_0_15px_rgba(239,68,68,0.3)] transition-all"
              >
                Create Account
              </button>
            </form>
          </div>
        </div>

        {/* Recruiters List */}
        <div className="lg:col-span-2">
          <div className="card-glass rounded-2xl overflow-hidden border border-white/10 h-full">
            <div className="p-6 border-b border-white/10 bg-white/5">
              <h3 className="text-xl font-bold text-gray-100">Registered Recruiters</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 text-gray-400 text-xs uppercase tracking-wider">
                    <th className="p-5 font-semibold border-b border-white/5">Name</th>
                    <th className="p-5 font-semibold border-b border-white/5">Email / Password</th>
                    <th className="p-5 font-semibold border-b border-white/5">Date Created</th>
                    <th className="p-5 font-semibold border-b border-white/5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {recruiters.map(recruiter => (
                    <tr key={recruiter.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-5 font-medium text-gray-200">
                        {recruiter.name}
                        <p className="text-xs text-gray-500 font-normal mt-1">ID: {recruiter.id}</p>
                      </td>
                      <td className="p-5">
                        <p className="text-sm text-gray-300">{recruiter.email}</p>
                        <p className="text-xs text-red-300/80 mt-1 font-mono">Pwd: {recruiter.passwordHash}</p>
                      </td>
                      <td className="p-5 text-gray-400 text-sm">
                        {recruiter.createdAt}
                      </td>
                      <td className="p-5 text-right">
                        <button
                          onClick={() => {
                            if (window.confirm('Are you sure you want to delete this recruiter account?')) {
                              deleteRecruiter(recruiter.id);
                            }
                          }}
                          className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors inline-flex"
                          title="Delete Recruiter"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {recruiters.length === 0 && (
                    <tr>
                      <td colSpan={4} className="p-10 text-center text-gray-500">
                        <div className="flex flex-col items-center justify-center">
                          <Users className="w-12 h-12 text-gray-600 mb-3" />
                          <p>No recruiter accounts have been created.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
