"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

// ==========================================
// Types
// ==========================================

export interface AdminAccount {
  username: string;
  passwordHash: string;
}

export interface RecruiterAccount {
  id: string;
  name: string;
  email: string;
  passwordHash: string; // Plain text for mock
  createdAt: string;
}

export interface ScoringCriteria {
  skillsWeight: number;
  experienceWeight: number;
  educationWeight: number;
  certificatesWeight: number;
  projectWeight: number;
}

export interface JobPost {
  id: string;
  recruiterId: string; // Ties job to the recruiter
  title: string;
  company: string;
  description: string;
  location: string;
  type: "Full-time" | "Part-time" | "Internship" | "Contract";
  requiredSkills: string[];
  minExperience: number;
  minCgpa: string;
  salary: string;
  status: "active" | "closed";
  scoring: ScoringCriteria;
  createdAt: string;
}

export interface Certificate {
  name: string;
  issuer: string;
  year: string;
}

export interface Internship {
  company: string;
  role: string;
  duration: string;
  description: string;
}

export interface SeekerProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  linkedinUrl: string;
  githubUrl: string;
  cgpa: string;
  degree: string;
  branch: string;
  university: string;
  passoutYear: string;
  skills: string[];
  certificates: Certificate[];
  internships: Internship[];
  experienceYears: string;
  resumeUrl: string;
  resumeFileName: string;
  resumeBase64: string;
  passwordHash?: string;
}

export interface Application {
  id: string;
  seekerId: string;
  jobId: string;
  appliedDate: string;
  status: "applied" | "shortlisted" | "interviewed" | "rejected";
  aiScore: number;
  scoreBreakdown: {
    skills: number;
    experience: number;
    education: number;
    certificates: number;
    projectRelevance: number;
  };
}

// ==========================================
// Database Context Interface
// ==========================================

interface DatabaseContextType {
  // DB Tables
  recruiters: RecruiterAccount[];
  seekers: SeekerProfile[];
  jobs: JobPost[];
  applications: Application[];

  // Admin Actions
  addRecruiter: (account: Omit<RecruiterAccount, "id" | "createdAt">) => void;
  deleteRecruiter: (id: string) => void;

  // Recruiter Actions
  currentRecruiter: RecruiterAccount | null;
  loginRecruiter: (email: string, pass: string) => boolean;
  logoutRecruiter: () => void;
  addJob: (job: Omit<JobPost, "id" | "recruiterId" | "createdAt">) => void;
  updateJob: (id: string, updates: Partial<JobPost>) => void;
  deleteJob: (id: string) => void;
  updateApplicantStatus: (seekerId: string, jobId: string, status: Application["status"]) => void;

  // Seeker Actions
  currentSeekerId: string | null;
  currentSeeker: SeekerProfile;
  loginSeeker: (email: string, pass: string) => boolean;
  updateProfile: (partial: Partial<SeekerProfile>) => void;
  isProfileComplete: boolean;
  applyToJob: (jobId: string) => void;
  hasApplied: (jobId: string) => boolean;
  logoutSeeker: () => void;

  // Aliases for backward compatibility
  profile: SeekerProfile;
  logout: () => void;
  appliedJobs: any[];
  getApplicantsForJob: (jobId: string) => (Application & { profile: SeekerProfile })[];

  // Admin Auth
  adminAccount: AdminAccount;
  isAdminLoggedIn: boolean;
  loginAdmin: (username: string, pass: string) => boolean;
  logoutAdmin: () => void;
  updateAdmin: (partial: Partial<AdminAccount>) => void;
}

// ==========================================
// Initial / Default Data
// ==========================================

const defaultSeekerProfile: SeekerProfile = {
  id: "seeker-1",
  fullName: "", email: "", phone: "", dateOfBirth: "", gender: "",
  linkedinUrl: "", githubUrl: "", cgpa: "", degree: "", branch: "",
  university: "", passoutYear: "", skills: [], certificates: [],
  internships: [], experienceYears: "", resumeUrl: "", resumeFileName: "", resumeBase64: "",
};

// ==========================================
// AI Scoring Logic
// ==========================================
function calculateAIScore(seeker: SeekerProfile, job: JobPost): Application["scoreBreakdown"] {
  const scoring = job.scoring;
  
  // Skills score
  const matchedSkills = job.requiredSkills.filter((rs) =>
    seeker.skills.some((ss) => ss.toLowerCase() === rs.toLowerCase())
  );
  const skillsScore = job.requiredSkills.length > 0
    ? Math.round((matchedSkills.length / job.requiredSkills.length) * scoring.skillsWeight)
    : scoring.skillsWeight;

  // Experience score
  const seekerExp = parseInt(seeker.experienceYears) || 0;
  const expScore = job.minExperience <= 0
    ? scoring.experienceWeight
    : seekerExp >= job.minExperience
      ? scoring.experienceWeight
      : Math.round((seekerExp / job.minExperience) * scoring.experienceWeight);

  // Education score
  const seekerCgpa = parseFloat(seeker.cgpa) || 0;
  const minCgpa = parseFloat(job.minCgpa) || 0;
  const eduScore = minCgpa <= 0
    ? scoring.educationWeight
    : seekerCgpa >= minCgpa
      ? scoring.educationWeight
      : Math.round((seekerCgpa / minCgpa) * scoring.educationWeight);

  // Certificates score
  const certScore = seeker.certificates.length > 0
    ? Math.min(scoring.certificatesWeight, Math.round((seeker.certificates.length / 2) * scoring.certificatesWeight))
    : 0;

  // Project relevance
  const descWords = new Set(job.description.toLowerCase().split(/\W+/).filter(w => w.length > 3));
  const seekerWords = new Set([
    ...seeker.skills.map(s => s.toLowerCase()),
    ...seeker.internships.flatMap(i => i.description.toLowerCase().split(/\W+/).filter(w => w.length > 3)),
  ]);
  const overlap = [...descWords].filter(w => seekerWords.has(w)).length;
  const projectScore = descWords.size > 0
    ? Math.min(scoring.projectWeight, Math.round((overlap / descWords.size) * scoring.projectWeight * 2))
    : scoring.projectWeight;

  return {
    skills: skillsScore,
    experience: expScore,
    education: eduScore,
    certificates: certScore,
    projectRelevance: projectScore,
  };
}

// ==========================================
// Context Implementation
// ==========================================
const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);
const DB_KEY = "talenthub_global_db";

export function DatabaseProvider({ children }: { children: React.ReactNode }) {
  // DB Tables
  const [recruiters, setRecruiters] = useState<RecruiterAccount[]>([]);
  const [seekers, setSeekers] = useState<SeekerProfile[]>([defaultSeekerProfile]);
  const [jobs, setJobs] = useState<JobPost[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  
  // Auth states
  const [currentRecruiterId, setCurrentRecruiterId] = useState<string | null>(null);
  const [currentSeekerId, setCurrentSeekerId] = useState<string | null>("seeker-1");
  const [adminAccount, setAdminAccount] = useState<AdminAccount>({ username: "sidharth", passwordHash: "123" });
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  
  const [hydrated, setHydrated] = useState(false);

  // --- Load State ---
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DB_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.recruiters) setRecruiters(parsed.recruiters);
        if (parsed.seekers) setSeekers(parsed.seekers);
        if (parsed.jobs) setJobs(parsed.jobs);
        if (parsed.applications) setApplications(parsed.applications);
        if (parsed.currentRecruiterId) setCurrentRecruiterId(parsed.currentRecruiterId);
        if (parsed.currentSeekerId) setCurrentSeekerId(parsed.currentSeekerId);
        if (parsed.adminAccount) setAdminAccount(parsed.adminAccount);
        if (parsed.isAdminLoggedIn) setIsAdminLoggedIn(parsed.isAdminLoggedIn);
      }
    } catch (e) {
      console.error("Failed to load DB", e);
    }
    setHydrated(true);
  }, []);

  // --- Save State ---
  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(DB_KEY, JSON.stringify({
        recruiters,
        seekers,
        jobs,
        applications,
        currentRecruiterId,
        currentSeekerId,
        adminAccount,
        isAdminLoggedIn
      }));
    }
  }, [recruiters, seekers, jobs, applications, currentRecruiterId, currentSeekerId, adminAccount, isAdminLoggedIn, hydrated]);


  // ==========================================
  // Admin Methods
  // ==========================================
  const addRecruiter = useCallback((account: Omit<RecruiterAccount, "id" | "createdAt">) => {
    setRecruiters(prev => [...prev, {
      ...account,
      id: `rec-${Date.now()}`,
      createdAt: new Date().toISOString().split("T")[0]
    }]);
  }, []);

  const deleteRecruiter = useCallback((id: string) => {
    setRecruiters(prev => prev.filter(r => r.id !== id));
    // Optionally delete their jobs and applications here
  }, []);

  // ==========================================
  // Recruiter Methods
  // ==========================================
  const currentRecruiter = recruiters.find(r => r.id === currentRecruiterId) || null;

  const loginRecruiter = useCallback((email: string, pass: string) => {
    const rec = recruiters.find(r => r.email === email && r.passwordHash === pass);
    if (rec) {
      setCurrentRecruiterId(rec.id);
      return true;
    }
    return false;
  }, [recruiters]);

  const logoutRecruiter = useCallback(() => {
    setCurrentRecruiterId(null);
    window.location.href = "/recruiter/login";
  }, []);

  const addJob = useCallback((job: Omit<JobPost, "id" | "recruiterId" | "createdAt">) => {
    if (!currentRecruiterId) return;
    setJobs(prev => [...prev, {
      ...job,
      id: `job-${Date.now()}`,
      recruiterId: currentRecruiterId,
      createdAt: new Date().toISOString().split("T")[0]
    }]);
  }, [currentRecruiterId]);

  const updateJob = useCallback((id: string, updates: Partial<JobPost>) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, ...updates } : j));
  }, []);

  const deleteJob = useCallback((id: string) => {
    setJobs(prev => prev.filter(j => j.id !== id));
    setApplications(prev => prev.filter(a => a.jobId !== id));
  }, []);

  const updateApplicantStatus = useCallback((seekerId: string, jobId: string, status: Application["status"]) => {
    setApplications(prev => prev.map(a => (a.seekerId === seekerId && a.jobId === jobId ? { ...a, status } : a)));
  }, []);

  // ==========================================
  // Seeker Methods
  // ==========================================
  const currentSeeker = seekers.find(s => s.id === currentSeekerId) || seekers[0] || defaultSeekerProfile;

  const loginSeeker = useCallback((email: string, pass: string) => {
    const match = seekers.find(s => s.email === email && s.passwordHash === pass);
    if (match) {
      setCurrentSeekerId(match.id);
      return true;
    }
    return false;
  }, [seekers]);

  const updateProfile = useCallback((partial: Partial<SeekerProfile>) => {
    setSeekers(prev => prev.map(s => s.id === currentSeeker.id ? { ...s, ...partial } : s));
  }, [currentSeeker.id]);

  const isProfileComplete = Boolean(
    currentSeeker.fullName.trim() && currentSeeker.email.trim() &&
    currentSeeker.phone.trim() && currentSeeker.dateOfBirth.trim() &&
    currentSeeker.gender.trim() && currentSeeker.cgpa.trim() &&
    currentSeeker.degree.trim() && currentSeeker.branch.trim() &&
    currentSeeker.university.trim() && currentSeeker.passoutYear.trim() &&
    currentSeeker.skills.length > 0 && currentSeeker.certificates.length > 0 &&
    currentSeeker.internships.length > 0 && currentSeeker.experienceYears.trim()
  );

  const applyToJob = useCallback((jobId: string) => {
    const job = jobs.find(j => j.id === jobId);
    if (!job) return;

    const breakdown = calculateAIScore(currentSeeker, job);
    const aiScore = breakdown.skills + breakdown.experience + breakdown.education + breakdown.certificates + breakdown.projectRelevance;

    setApplications(prev => {
      if (prev.some(a => a.jobId === jobId && a.seekerId === currentSeeker.id)) return prev;
      return [...prev, {
        id: `app-${Date.now()}`,
        seekerId: currentSeeker.id,
        jobId,
        appliedDate: new Date().toISOString().split("T")[0],
        status: aiScore > 80 ? "shortlisted" : "applied",
        aiScore,
        scoreBreakdown: breakdown
      }];
    });
  }, [jobs, currentSeeker]);

  const hasApplied = useCallback((jobId: string) => {
    return applications.some(a => a.jobId === jobId && a.seekerId === currentSeeker.id);
  }, [applications, currentSeeker.id]);

  const logoutSeeker = useCallback(() => {
    // Generate a new guest session for the next visitor
    const newId = `guest-${Date.now()}`;
    setSeekers(prev => [...prev, { ...defaultSeekerProfile, id: newId }]);
    setCurrentSeekerId(newId);
    window.location.href = "/";
  }, []);

  const getApplicantsForJob = useCallback((jobId: string) => {
    return applications
      .filter((a) => a.jobId === jobId)
      .map((a) => ({ ...a, profile: seekers.find((s) => s.id === a.seekerId)! }))
      .filter((a) => a.profile)
      .sort((a, b) => b.aiScore - a.aiScore);
  }, [applications, seekers]);

  const appliedJobs = applications
    .filter(a => a.seekerId === currentSeeker.id)
    .map(a => {
      const job = jobs.find(j => j.id === a.jobId);
      return {
        ...a,
        jobTitle: job?.title || "Unknown Job",
        company: job?.company || "Unknown Company"
      };
    });

  // ==========================================
  // Admin Methods
  // ==========================================
  const loginAdmin = useCallback((username: string, pass: string) => {
    if (username === adminAccount.username && pass === adminAccount.passwordHash) {
      setIsAdminLoggedIn(true);
      return true;
    }
    return false;
  }, [adminAccount]);

  const logoutAdmin = useCallback(() => {
    setIsAdminLoggedIn(false);
    window.location.href = "/admin/login";
  }, []);

  const updateAdminAccount = useCallback((partial: Partial<AdminAccount>) => {
    setAdminAccount(prev => ({ ...prev, ...partial }));
  }, []);

  if (!hydrated) return null;

  return (
    <DatabaseContext.Provider value={{
      recruiters, seekers, jobs, applications,
      addRecruiter, deleteRecruiter,
      currentRecruiter, loginRecruiter, logoutRecruiter, addJob, updateJob, deleteJob, updateApplicantStatus,
      currentSeekerId, currentSeeker, loginSeeker, updateProfile, isProfileComplete, applyToJob, hasApplied, logoutSeeker,
      getApplicantsForJob, appliedJobs,
      profile: currentSeeker, logout: logoutSeeker,
      adminAccount, isAdminLoggedIn, loginAdmin, logoutAdmin, updateAdmin: updateAdminAccount
    }}>
      {children}
    </DatabaseContext.Provider>
  );
}

export function useDatabase() {
  const ctx = useContext(DatabaseContext);
  if (!ctx) throw new Error("useDatabase must be used within DatabaseProvider");
  return ctx;
}
