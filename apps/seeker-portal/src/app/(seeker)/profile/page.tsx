"use client";

import { useDatabase, type Certificate, type Internship } from "@/context/DatabaseContext";
import {
  User,
  Mail,
  Phone,
  Calendar,
  Globe,
  Code2,
  GraduationCap,
  Award,
  Briefcase,
  Plus,
  X,
  Save,
  CheckCircle2,
  AlertCircle,
  FileUp,
  FileText,
  Download,
  Trash2,
} from "lucide-react";
import { useState, useRef } from "react";
import Autocomplete from "@/components/Autocomplete";
import { DEGREES, BRANCHES, COLLEGES, SKILLS, CERTIFICATE_ISSUERS, CERTIFICATE_NAMES } from "@/lib/datasets";

// ---- Reusable form input ----
function FormInput({
  label,
  icon: Icon,
  required = true,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  icon: React.ElementType;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  const isEmpty = required && !value.trim();
  return (
    <div>
      <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
        <Icon className="w-4 h-4 text-slate-500" />
        {label}
        {required && <span className="text-red-400 text-xs">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full bg-white/[0.04] border rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 input-glow transition-all ${
          isEmpty ? "border-red-500/30" : "border-white/10 focus:border-indigo-500/50"
        }`}
      />
      {isEmpty && (
        <p className="text-red-400/80 text-xs mt-1 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" /> Required
        </p>
      )}
    </div>
  );
}

// ---- Section wrapper ----
function Section({
  title,
  icon: Icon,
  children,
  className = "",
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`card-glass rounded-2xl p-6 md:p-8 space-y-6 ${className}`}>
      <h2 className="text-lg font-bold text-white flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-indigo-500/15 flex items-center justify-center">
          <Icon className="w-4 h-4 text-indigo-400" />
        </div>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function ProfilePage() {
  const { profile, updateProfile, isProfileComplete } = useDatabase();
  const [saved, setSaved] = useState(false);
  const [isViewingResume, setIsViewingResume] = useState(false);
  const [skillInput, setSkillInput] = useState("");
  const skillInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const removeSkill = (skill: string) => {
    updateProfile({ skills: profile.skills.filter((s) => s !== skill) });
  };

  // ---- Certificate helpers ----
  const addCertificate = () => {
    updateProfile({
      certificates: [...profile.certificates, { name: "", issuer: "", year: "" }],
    });
  };

  const updateCert = (idx: number, field: keyof Certificate, val: string) => {
    const certs = [...profile.certificates];
    certs[idx] = { ...certs[idx], [field]: val };
    updateProfile({ certificates: certs });
  };

  const removeCert = (idx: number) => {
    updateProfile({ certificates: profile.certificates.filter((_, i) => i !== idx) });
  };

  // ---- Internship helpers ----
  const addInternship = () => {
    updateProfile({
      internships: [
        ...profile.internships,
        { company: "", role: "", duration: "", description: "" },
      ],
    });
  };

  const updateIntern = (idx: number, field: keyof Internship, val: string) => {
    const interns = [...profile.internships];
    interns[idx] = { ...interns[idx], [field]: val };
    updateProfile({ internships: interns });
  };

  const removeIntern = (idx: number) => {
    updateProfile({ internships: profile.internships.filter((_, i) => i !== idx) });
  };

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">My Profile</h1>
          <p className="text-slate-400 text-sm mt-1">
            All fields are mandatory. Complete your profile to browse jobs.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {isProfileComplete && (
            <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full">
              <CheckCircle2 className="w-3.5 h-3.5" /> Complete
            </span>
          )}
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 active:translate-y-px"
          >
            <Save className="w-4 h-4" />
            {saved ? "Saved!" : "Save Profile"}
          </button>
        </div>
      </div>

      {/* Personal Information */}
      <Section title="Personal Information" icon={User} className="relative z-[70]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormInput
            label="Full Name"
            icon={User}
            value={profile.fullName}
            onChange={(v) => updateProfile({ fullName: v })}
            placeholder="John Doe"
          />
          <FormInput
            label="Email Address"
            icon={Mail}
            type="email"
            value={profile.email}
            onChange={(v) => updateProfile({ email: v })}
            placeholder="john@example.com"
          />
          <div>
            <FormInput
              label="Phone Number"
              icon={Phone}
              type="tel"
              value={profile.phone}
              onChange={(v) => {
                // only allow numbers
                const numeric = v.replace(/\D/g, '');
                if (numeric.length <= 10) {
                  updateProfile({ phone: numeric });
                }
              }}
              placeholder="9876543210"
            />
            {profile.phone.length > 0 && profile.phone.length < 10 && (
              <p className="text-amber-400/80 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> Must be exactly 10 digits
              </p>
            )}
          </div>
          <FormInput
            label="Date of Birth"
            icon={Calendar}
            type="date"
            value={profile.dateOfBirth}
            onChange={(v) => updateProfile({ dateOfBirth: v })}
          />
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
              <User className="w-4 h-4 text-slate-500" />
              Gender <span className="text-red-400 text-xs">*</span>
            </label>
            <select
              value={profile.gender}
              onChange={(e) => updateProfile({ gender: e.target.value })}
              className={`w-full bg-white/[0.04] border rounded-lg px-4 py-2.5 text-sm text-white input-glow transition-all appearance-none ${
                !profile.gender ? "border-red-500/30" : "border-white/10"
              }`}
            >
              <option value="" className="bg-slate-800">Select Gender</option>
              <option value="Male" className="bg-slate-800">Male</option>
              <option value="Female" className="bg-slate-800">Female</option>
              <option value="Other" className="bg-slate-800">Other</option>
            </select>
            {!profile.gender && (
              <p className="text-red-400/80 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> Required
              </p>
            )}
          </div>
          <div className="col-span-1 md:col-span-2 mt-2 p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-xl">
            <h3 className="text-sm font-medium text-indigo-300 mb-1">Save Account (Optional)</h3>
            <p className="text-xs text-slate-400 mb-3">Set a password to save your profile and log in later from any device. Leave blank to continue as a guest.</p>
            <FormInput
              label="Password"
              icon={User} // using User icon or something generic since Lock isn't imported
              type="password"
              required={false}
              value={profile.passwordHash || ""}
              onChange={(v) => updateProfile({ passwordHash: v })}
              placeholder="••••••••"
            />
          </div>
        </div>
      </Section>

      {/* Social Links */}
      <Section title="Social Links" icon={Globe} className="relative z-[60]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormInput
            label="LinkedIn URL"
            icon={Globe}
            value={profile.linkedinUrl}
            onChange={(v) => updateProfile({ linkedinUrl: v })}
            placeholder="https://linkedin.com/in/yourprofile"
          />
          <FormInput
            label="GitHub URL"
            icon={Code2}
            value={profile.githubUrl}
            onChange={(v) => updateProfile({ githubUrl: v })}
            placeholder="https://github.com/yourusername"
          />
        </div>
      </Section>

      {/* Academic Details */}
      <Section title="Academic Details / Eligibility" icon={GraduationCap} className="relative z-[50]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormInput
            label="CGPA / Percentage"
            icon={GraduationCap}
            value={profile.cgpa}
            onChange={(v) => updateProfile({ cgpa: v })}
            placeholder="8.5 / 85%"
          />
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
              <GraduationCap className="w-4 h-4 text-slate-500" />
              Degree <span className="text-red-400 text-xs">*</span>
            </label>
            <select
              value={profile.degree}
              onChange={(e) => updateProfile({ degree: e.target.value })}
              className={`w-full bg-white/[0.04] border rounded-lg px-4 py-2.5 text-sm text-white input-glow transition-all appearance-none ${
                !profile.degree ? "border-red-500/30" : "border-white/10"
              }`}
            >
              <option value="" className="bg-slate-800">Select Degree</option>
              {DEGREES.map((deg) => (
                <option key={deg} value={deg} className="bg-slate-800">{deg}</option>
              ))}
            </select>
            {!profile.degree && (
              <p className="text-red-400/80 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> Required
              </p>
            )}
          </div>
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
              <GraduationCap className="w-4 h-4 text-slate-500" />
              Branch / Specialization <span className="text-red-400 text-xs">*</span>
            </label>
            <select
              value={profile.branch}
              onChange={(e) => updateProfile({ branch: e.target.value })}
              className={`w-full bg-white/[0.04] border rounded-lg px-4 py-2.5 text-sm text-white input-glow transition-all appearance-none ${
                !profile.branch ? "border-red-500/30" : "border-white/10"
              }`}
            >
              <option value="" className="bg-slate-800">Select Branch</option>
              {BRANCHES.map((branch) => (
                <option key={branch} value={branch} className="bg-slate-800">{branch}</option>
              ))}
            </select>
            {!profile.branch && (
              <p className="text-red-400/80 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> Required
              </p>
            )}
          </div>
          <Autocomplete
            label="University"
            icon={GraduationCap}
            value={profile.university}
            onChange={(v) => updateProfile({ university: v })}
            options={COLLEGES}
            placeholder="Search your college..."
          />
          <FormInput
            label="Passout Year"
            icon={Calendar}
            value={profile.passoutYear}
            onChange={(v) => updateProfile({ passoutYear: v })}
            placeholder="2024"
          />
          <FormInput
            label="Total Experience (years)"
            icon={Briefcase}
            value={profile.experienceYears}
            onChange={(v) => updateProfile({ experienceYears: v })}
            placeholder="0"
          />
        </div>
      </Section>

      {/* Skills */}
      <Section title="Skills" icon={Award} className="relative z-[40]">
        <div>
          <div className="mb-4">
            <Autocomplete
              label="Add Skill"
              icon={Code2}
              required={false}
              value=""
              onChange={(opt) => {
                if (opt && !profile.skills.includes(opt)) {
                  updateProfile({ skills: [...profile.skills, opt] });
                }
              }}
              options={SKILLS}
              placeholder="Search and select a skill..."
            />
          </div>
          {profile.skills.length === 0 && (
            <p className="text-red-400/80 text-xs flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> Add at least one skill
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <span key={skill} className="tag-chip">
                {skill}
                <button onClick={() => removeSkill(skill)}>×</button>
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* Certificates */}
      <Section title="Certificates" icon={Award} className="relative z-[30]">
        <div className="space-y-4">
          {profile.certificates.map((cert, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 md:grid-cols-[1fr_1fr_100px_40px] gap-3 items-start bg-white/[0.02] p-4 rounded-xl border border-white/5 relative"
              style={{ zIndex: 100 - idx }}
            >
              <Autocomplete
                label="Certificate Name"
                value={cert.name}
                onChange={(val) => updateCert(idx, "name", val)}
                options={CERTIFICATE_NAMES}
                placeholder="AWS Certified..."
              />
              <Autocomplete
                label="Issuer"
                value={cert.issuer}
                onChange={(val) => updateCert(idx, "issuer", val)}
                options={CERTIFICATE_ISSUERS}
                placeholder="Amazon..."
              />
              <div>
                <label className="text-xs text-slate-400 mb-1 block h-[22px] flex items-center gap-1">
                  Year <span className="text-red-400">*</span>
                </label>
                <input
                  value={cert.year}
                  onChange={(e) => updateCert(idx, "year", e.target.value)}
                  placeholder="2024"
                  className={`w-full bg-white/[0.04] border rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-500 input-glow ${
                    !cert.year ? "border-red-500/30" : "border-white/10"
                  }`}
                />
              </div>
              <button
                onClick={() => removeCert(idx)}
                className="w-9 h-9 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 flex items-center justify-center transition-all self-end mb-[2px]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
          {profile.certificates.length === 0 && (
            <p className="text-red-400/80 text-xs flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> Add at least one certificate
            </p>
          )}
          <button
            onClick={addCertificate}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.04] border border-dashed border-white/10 text-slate-400 hover:text-white hover:border-indigo-500/30 hover:bg-indigo-500/5 text-sm transition-all w-full justify-center"
          >
            <Plus className="w-4 h-4" /> Add Certificate
          </button>
        </div>
      </Section>

      {/* Internship / Experience */}
      <Section title="Internship / Experience" icon={Briefcase} className="relative z-[20]">
        <div className="space-y-4">
          {profile.internships.map((intern, idx) => (
            <div
              key={idx}
              className="bg-white/[0.02] p-5 rounded-xl border border-white/5 space-y-3"
            >
              <div className="flex justify-between items-start">
                <span className="text-xs font-medium text-indigo-400">
                  Experience #{idx + 1}
                </span>
                <button
                  onClick={() => removeIntern(idx)}
                  className="w-7 h-7 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 flex items-center justify-center transition-all"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Company *</label>
                  <input
                    value={intern.company}
                    onChange={(e) => updateIntern(idx, "company", e.target.value)}
                    placeholder="Google"
                    className={`w-full bg-white/[0.04] border rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 input-glow ${
                      !intern.company ? "border-red-500/30" : "border-white/10"
                    }`}
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Role *</label>
                  <input
                    value={intern.role}
                    onChange={(e) => updateIntern(idx, "role", e.target.value)}
                    placeholder="Software Intern"
                    className={`w-full bg-white/[0.04] border rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 input-glow ${
                      !intern.role ? "border-red-500/30" : "border-white/10"
                    }`}
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Duration *</label>
                  <input
                    value={intern.duration}
                    onChange={(e) => updateIntern(idx, "duration", e.target.value)}
                    placeholder="3 months"
                    className={`w-full bg-white/[0.04] border rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 input-glow ${
                      !intern.duration ? "border-red-500/30" : "border-white/10"
                    }`}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Description *</label>
                <textarea
                  value={intern.description}
                  onChange={(e) => updateIntern(idx, "description", e.target.value)}
                  placeholder="Describe your responsibilities and achievements..."
                  rows={3}
                  className={`w-full bg-white/[0.04] border rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 input-glow resize-none ${
                    !intern.description ? "border-red-500/30" : "border-white/10"
                  }`}
                />
              </div>
            </div>
          ))}
          {profile.internships.length === 0 && (
            <p className="text-red-400/80 text-xs flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> Add at least one internship or experience
            </p>
          )}
          <button
            onClick={addInternship}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.04] border border-dashed border-white/10 text-slate-400 hover:text-white hover:border-indigo-500/30 hover:bg-indigo-500/5 text-sm transition-all w-full justify-center"
          >
            <Plus className="w-4 h-4" /> Add Experience
          </button>
        </div>
      </Section>

      {/* Resume Upload */}
      <Section title="Resume (PDF)" icon={FileUp} className="relative z-[10]">
        <div>
          {profile.resumeBase64 ? (
            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-white/[0.03] border border-white/10 rounded-xl p-5">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/15 flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6 text-indigo-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    {profile.resumeFileName}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    PDF • {Math.round(profile.resumeBase64.length * 0.75 / 1024)} KB
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsViewingResume(!isViewingResume)}
                    className="p-2 rounded-lg bg-indigo-500/15 text-indigo-400 hover:bg-indigo-500/25 transition-all"
                    title={isViewingResume ? "Close Viewer" : "View Resume"}
                  >
                    {isViewingResume ? <X className="w-4 h-4" /> : <span className="text-lg">👁</span>}
                  </button>
                  <button
                    onClick={() => {
                      updateProfile({ resumeFileName: "", resumeBase64: "", resumeUrl: "" });
                      setIsViewingResume(false);
                    }}
                    className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              {isViewingResume && (
                <div className="w-full h-[600px] border border-white/10 rounded-xl overflow-hidden bg-white/5">
                  <iframe 
                    src={`${profile.resumeBase64}#toolbar=0`}
                    className="w-full h-full pointer-events-auto"
                    title="Resume Preview"
                  />
                </div>
              )}
            </div>
          ) : (
            <>
              <label
                htmlFor="resume-upload"
                className="flex flex-col items-center gap-3 p-8 border-2 border-dashed border-white/10 rounded-xl cursor-pointer hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all text-center"
                onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
                onDrop={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  const file = e.dataTransfer.files[0];
                  if (file && file.type === "application/pdf") {
                    const reader = new FileReader();
                    reader.onload = () => {
                      updateProfile({
                        resumeBase64: reader.result as string,
                        resumeFileName: file.name,
                        resumeUrl: file.name,
                      });
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              >
                <FileUp className="w-10 h-10 text-slate-500" />
                <div>
                  <p className="text-sm font-medium text-slate-300">Click to upload or drag &amp; drop</p>
                  <p className="text-xs text-slate-500 mt-1">PDF files only (max 5MB)</p>
                </div>
              </label>
              <input
                id="resume-upload"
                type="file"
                accept=".pdf,application/pdf"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file && file.type === "application/pdf") {
                    const reader = new FileReader();
                    reader.onload = () => {
                      updateProfile({
                        resumeBase64: reader.result as string,
                        resumeFileName: file.name,
                        resumeUrl: file.name,
                      });
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />
              <p className="text-red-400/80 text-xs mt-2 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> Resume is required
              </p>
            </>
          )}
        </div>
      </Section>

      {/* Bottom Save */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 active:translate-y-px"
        >
          <Save className="w-5 h-5" />
          {saved ? "Saved Successfully!" : "Save All Changes"}
        </button>
      </div>
    </div>
  );
}
