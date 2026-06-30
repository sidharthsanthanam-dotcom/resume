"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

// --- Types ---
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

export interface ProfileData {
  // Personal
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  // Social
  linkedinUrl: string;
  githubUrl: string;
  // Academic
  cgpa: string;
  degree: string;
  branch: string;
  university: string;
  passoutYear: string;
  // Skills
  skills: string[];
  // Certificates
  certificates: Certificate[];
  // Experience
  internships: Internship[];
  experienceYears: string;
  // Resume
  resumeUrl: string;
  resumeFileName: string;
  resumeBase64: string;
}

export interface AppliedJob {
  jobId: number;
  jobTitle: string;
  company: string;
  appliedDate: string;
  status: "applied" | "shortlisted" | "interviewed" | "rejected";
  aiScore: number;
}

interface ProfileContextType {
  profile: ProfileData;
  setProfile: (p: ProfileData) => void;
  updateProfile: (partial: Partial<ProfileData>) => void;
  isProfileComplete: boolean;
  appliedJobs: AppliedJob[];
  applyToJob: (job: AppliedJob) => void;
  hasApplied: (jobId: number) => boolean;
  logout: () => void;
}

const defaultProfile: ProfileData = {
  fullName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  gender: "",
  linkedinUrl: "",
  githubUrl: "",
  cgpa: "",
  degree: "",
  branch: "",
  university: "",
  passoutYear: "",
  skills: [],
  certificates: [],
  internships: [],
  experienceYears: "",
  resumeUrl: "",
  resumeFileName: "",
  resumeBase64: "",
};

const PROFILE_KEY = "seeker_profile";
const APPLIED_KEY = "seeker_applied_jobs";

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfileState] = useState<ProfileData>(defaultProfile);
  const [appliedJobs, setAppliedJobs] = useState<AppliedJob[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(PROFILE_KEY);
      if (saved) {
        setProfileState({ ...defaultProfile, ...JSON.parse(saved) });
      }
      const savedApps = localStorage.getItem(APPLIED_KEY);
      if (savedApps) {
        setAppliedJobs(JSON.parse(savedApps));
      }
    } catch {}
    setHydrated(true);
  }, []);

  // Persist profile
  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    }
  }, [profile, hydrated]);

  // Persist applied jobs
  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(APPLIED_KEY, JSON.stringify(appliedJobs));
    }
  }, [appliedJobs, hydrated]);

  const setProfile = useCallback((p: ProfileData) => {
    setProfileState(p);
  }, []);

  const updateProfile = useCallback((partial: Partial<ProfileData>) => {
    setProfileState((prev) => ({ ...prev, ...partial }));
  }, []);

  const isProfileComplete = Boolean(
    profile.fullName.trim() &&
    profile.email.trim() &&
    profile.phone.trim() &&
    profile.dateOfBirth.trim() &&
    profile.gender.trim() &&
    profile.linkedinUrl.trim() &&
    profile.githubUrl.trim() &&
    profile.cgpa.trim() &&
    profile.degree.trim() &&
    profile.branch.trim() &&
    profile.university.trim() &&
    profile.passoutYear.trim() &&
    profile.skills.length > 0 &&
    profile.certificates.length > 0 &&
    profile.certificates.every((c) => c.name && c.issuer && c.year) &&
    profile.internships.length > 0 &&
    profile.internships.every((i) => i.company && i.role && i.duration && i.description) &&
    profile.experienceYears.trim()
  );

  const applyToJob = useCallback((job: AppliedJob) => {
    setAppliedJobs((prev) => {
      if (prev.some((j) => j.jobId === job.jobId)) return prev;
      return [...prev, job];
    });
  }, []);

  const hasApplied = useCallback(
    (jobId: number) => appliedJobs.some((j) => j.jobId === jobId),
    [appliedJobs]
  );

  const logout = useCallback(() => {
    setProfileState(defaultProfile);
    setAppliedJobs([]);
    localStorage.removeItem(PROFILE_KEY);
    localStorage.removeItem(APPLIED_KEY);
    window.location.href = "/";
  }, []);

  if (!hydrated) {
    return null; // Avoid SSR hydration mismatch
  }

  return (
    <ProfileContext.Provider
      value={{
        profile,
        setProfile,
        updateProfile,
        isProfileComplete,
        appliedJobs,
        applyToJob,
        hasApplied,
        logout,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile must be used within ProfileProvider");
  return ctx;
}
