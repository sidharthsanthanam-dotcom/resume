"use client";

import { useState } from "react";
import { Save } from "lucide-react";

export default function RecruiterSettingsPage() {
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Settings saved successfully!");
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-4xl font-bold gradient-text pb-1">Settings</h1>
        <p className="text-gray-400 mt-2">Manage your recruiter preferences and account details.</p>
      </div>

      <div className="space-y-8">
        {/* Profile Settings */}
        <div className="card-glass p-8 rounded-2xl space-y-6">
          <h2 className="text-2xl font-bold text-gray-100 border-b border-white/10 pb-4">Account Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
              <input type="text" defaultValue="Recruiter Admin" className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white input-glow outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <input type="email" defaultValue="admin@talenthub.com" disabled className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-gray-500 cursor-not-allowed outline-none" />
              <p className="text-xs text-gray-500 mt-1">Contact your system administrator to change email.</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Company Name</label>
              <input type="text" defaultValue="TalentHub Corp" className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white input-glow outline-none" />
            </div>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="card-glass p-8 rounded-2xl space-y-6">
          <h2 className="text-2xl font-bold text-gray-100 border-b border-white/10 pb-4">Notification Preferences</h2>
          
          <div className="space-y-4">
            <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/10">
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-white/20 bg-white/10 text-indigo-500 focus:ring-indigo-500/50" />
              <div>
                <p className="font-medium text-gray-200">New Applicant Alerts</p>
                <p className="text-sm text-gray-500">Receive an email when someone applies to your jobs.</p>
              </div>
            </label>
            
            <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/10">
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-white/20 bg-white/10 text-indigo-500 focus:ring-indigo-500/50" />
              <div>
                <p className="font-medium text-gray-200">Daily Summary</p>
                <p className="text-sm text-gray-500">Get a daily digest of all your active job postings.</p>
              </div>
            </label>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button 
            onClick={handleSave} 
            disabled={loading}
            className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-500 disabled:opacity-70 shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all"
          >
            {loading ? "Saving..." : (
              <>
                <Save className="w-5 h-5" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
