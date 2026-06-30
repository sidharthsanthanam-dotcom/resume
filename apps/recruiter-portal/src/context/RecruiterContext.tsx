"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

// --- Types ---
export interface ScoringCriteria {
  skillsWeight: number;       // points for skills match (out of 100)
  experienceWeight: number;   // points for experience match
  educationWeight: number;    // points for education/CGPA
  certificatesWeight: number; // points for certificates
  projectWeight: number;      // points for project/description relevance
}

export interface JobPost {
  id: string;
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

export interface SeekerProfile {
  id: number;
  name: string;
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
  certificates: { name: string; issuer: string; year: string }[];
  internships: { company: string; role: string; duration: string; description: string }[];
  experienceYears: string;
  resumeFileName: string;
  hasResume: boolean;
}

export interface Applicant {
  seekerId: number;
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

interface RecruiterContextType {
  jobs: JobPost[];
  addJob: (job: JobPost) => void;
  updateJob: (id: string, updates: Partial<JobPost>) => void;
  deleteJob: (id: string) => void;
  applicants: Applicant[];
  getApplicantsForJob: (jobId: string) => (Applicant & { profile: SeekerProfile })[];
  getSeekerProfile: (seekerId: number) => SeekerProfile | undefined;
  updateApplicantStatus: (seekerId: number, jobId: string, status: Applicant["status"]) => void;
}

// Mock seeker profiles
const mockSeekers: SeekerProfile[] = [
  {
    id: 1, name: "Alice Johnson", email: "alice@email.com", phone: "+91 9876543210",
    dateOfBirth: "1999-05-15", gender: "Female",
    linkedinUrl: "https://linkedin.com/in/alicejohnson", githubUrl: "https://github.com/alicejohnson",
    cgpa: "9.2", degree: "B.Tech", branch: "Computer Science",
    university: "IIT Delhi", passoutYear: "2023",
    skills: ["React", "Node.js", "TypeScript", "Python", "AWS", "Docker"],
    certificates: [
      { name: "AWS Solutions Architect", issuer: "Amazon", year: "2023" },
      { name: "React Advanced Patterns", issuer: "Meta", year: "2022" },
    ],
    internships: [
      { company: "Google", role: "SWE Intern", duration: "3 months", description: "Built internal tools using React and Go. Improved page load by 40%." },
      { company: "Microsoft", role: "Backend Intern", duration: "6 months", description: "Developed microservices for Azure platform. Handled 10K+ RPM." },
    ],
    experienceYears: "2", resumeFileName: "alice_resume.pdf", hasResume: true,
  },
  {
    id: 2, name: "Bob Smith", email: "bob@email.com", phone: "+91 9123456780",
    dateOfBirth: "2000-08-22", gender: "Male",
    linkedinUrl: "https://linkedin.com/in/bobsmith", githubUrl: "https://github.com/bobsmith",
    cgpa: "8.5", degree: "MCA", branch: "Software Engineering",
    university: "NIT Trichy", passoutYear: "2024",
    skills: ["Python", "Django", "PostgreSQL", "Docker", "React"],
    certificates: [
      { name: "Google Cloud Associate", issuer: "Google", year: "2024" },
    ],
    internships: [
      { company: "Flipkart", role: "Data Intern", duration: "4 months", description: "Analyzed user behavior data. Built ETL pipelines." },
    ],
    experienceYears: "1", resumeFileName: "bob_resume.pdf", hasResume: true,
  },
  {
    id: 3, name: "Charlie Davis", email: "charlie@email.com", phone: "+91 9988776655",
    dateOfBirth: "2001-01-10", gender: "Male",
    linkedinUrl: "https://linkedin.com/in/charliedavis", githubUrl: "https://github.com/charliedavis",
    cgpa: "7.8", degree: "B.Tech", branch: "IT",
    university: "VIT Vellore", passoutYear: "2025",
    skills: ["Java", "Spring Boot", "MySQL", "REST API"],
    certificates: [],
    internships: [
      { company: "TCS", role: "Developer Intern", duration: "2 months", description: "Built REST APIs for internal CRM system." },
    ],
    experienceYears: "0", resumeFileName: "", hasResume: false,
  },
  {
    id: 4, name: "Diana Patel", email: "diana@email.com", phone: "+91 9876501234",
    dateOfBirth: "2000-03-18", gender: "Female",
    linkedinUrl: "https://linkedin.com/in/dianapatel", githubUrl: "https://github.com/dianapatel",
    cgpa: "8.9", degree: "B.Tech", branch: "Computer Science",
    university: "BITS Pilani", passoutYear: "2023",
    skills: ["React", "TypeScript", "Node.js", "MongoDB", "GraphQL", "AWS"],
    certificates: [
      { name: "MongoDB Developer", issuer: "MongoDB", year: "2023" },
      { name: "TypeScript Expert", issuer: "Udemy", year: "2022" },
    ],
    internships: [
      { company: "Amazon", role: "SDE Intern", duration: "3 months", description: "Worked on AWS Lambda functions for serverless architecture." },
      { company: "Razorpay", role: "Frontend Intern", duration: "4 months", description: "Built payment dashboard using React and TypeScript." },
    ],
    experienceYears: "1", resumeFileName: "diana_resume.pdf", hasResume: true,
  },
];

// Calculate AI score based on seeker profile and job scoring criteria
function calculateAIScore(seeker: SeekerProfile, job: JobPost): Applicant["scoreBreakdown"] {
  const scoring = job.scoring;
  
  // Skills score
  const matchedSkills = job.requiredSkills.filter(
    (rs) => seeker.skills.some((ss) => ss.toLowerCase() === rs.toLowerCase())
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

  // Project relevance score (keyword overlap between description and seeker skills + internship desc)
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

const JOBS_KEY = "recruiter_jobs";
const APPLICANTS_KEY = "recruiter_applicants";

const RecruiterContext = createContext<RecruiterContextType | undefined>(undefined);

// Default jobs with scoring criteria
const defaultJobs: JobPost[] = [
  {
    id: "job-1",
    title: "Senior Full Stack Engineer",
    company: "TechCorp",
    description: "Build scalable web applications using modern React, Node.js, TypeScript. Lead frontend architecture, mentor junior developers, and optimize performance.",
    location: "Bangalore, India",
    type: "Full-time",
    requiredSkills: ["React", "Node.js", "TypeScript", "AWS"],
    minExperience: 2,
    minCgpa: "8.0",
    salary: "₹18-25 LPA",
    status: "active",
    scoring: { skillsWeight: 30, experienceWeight: 25, educationWeight: 20, certificatesWeight: 10, projectWeight: 15 },
    createdAt: "2026-06-28",
  },
  {
    id: "job-2",
    title: "Frontend Developer",
    company: "InnovateInc",
    description: "Create beautiful, responsive user interfaces. Work with designers to implement pixel-perfect designs using React and modern CSS.",
    location: "Hyderabad, India",
    type: "Full-time",
    requiredSkills: ["React", "CSS", "JavaScript", "TypeScript"],
    minExperience: 1,
    minCgpa: "7.5",
    salary: "₹8-15 LPA",
    status: "active",
    scoring: { skillsWeight: 35, experienceWeight: 20, educationWeight: 15, certificatesWeight: 10, projectWeight: 20 },
    createdAt: "2026-06-27",
  },
];

export function RecruiterProvider({ children }: { children: React.ReactNode }) {
  const [jobs, setJobs] = useState<JobPost[]>(defaultJobs);
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage
  useEffect(() => {
    try {
      const savedJobs = localStorage.getItem(JOBS_KEY);
      if (savedJobs) setJobs(JSON.parse(savedJobs));
      const savedApps = localStorage.getItem(APPLICANTS_KEY);
      if (savedApps) setApplicants(JSON.parse(savedApps));
    } catch {}
    setHydrated(true);
  }, []);

  // Persist
  useEffect(() => {
    if (hydrated) localStorage.setItem(JOBS_KEY, JSON.stringify(jobs));
  }, [jobs, hydrated]);

  useEffect(() => {
    if (hydrated) localStorage.setItem(APPLICANTS_KEY, JSON.stringify(applicants));
  }, [applicants, hydrated]);

  // Generate mock applicants when jobs exist
  useEffect(() => {
    if (hydrated && applicants.length === 0 && jobs.length > 0) {
      const mockApps: Applicant[] = [];
      for (const job of jobs) {
        for (const seeker of mockSeekers) {
          const breakdown = calculateAIScore(seeker, job);
          const total = breakdown.skills + breakdown.experience + breakdown.education + breakdown.certificates + breakdown.projectRelevance;
          mockApps.push({
            seekerId: seeker.id,
            jobId: job.id,
            appliedDate: "2026-06-29",
            status: total > 80 ? "shortlisted" : "applied",
            aiScore: total,
            scoreBreakdown: breakdown,
          });
        }
      }
      setApplicants(mockApps);
    }
  }, [hydrated, jobs, applicants.length]);

  const addJob = useCallback((job: JobPost) => {
    setJobs((prev) => [...prev, job]);
    // Auto-generate applicants for new job
    const newApps: Applicant[] = mockSeekers.map((seeker) => {
      const breakdown = calculateAIScore(seeker, job);
      const total = breakdown.skills + breakdown.experience + breakdown.education + breakdown.certificates + breakdown.projectRelevance;
      return {
        seekerId: seeker.id,
        jobId: job.id,
        appliedDate: new Date().toISOString().split("T")[0],
        status: total > 80 ? "shortlisted" : "applied" as const,
        aiScore: total,
        scoreBreakdown: breakdown,
      };
    });
    setApplicants((prev) => [...prev, ...newApps]);
  }, []);

  const updateJob = useCallback((id: string, updates: Partial<JobPost>) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, ...updates } : j)));
  }, []);

  const deleteJob = useCallback((id: string) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
    setApplicants((prev) => prev.filter((a) => a.jobId !== id));
  }, []);

  const getApplicantsForJob = useCallback(
    (jobId: string) => {
      return applicants
        .filter((a) => a.jobId === jobId)
        .map((a) => ({ ...a, profile: mockSeekers.find((s) => s.id === a.seekerId)! }))
        .filter((a) => a.profile)
        .sort((a, b) => b.aiScore - a.aiScore);
    },
    [applicants]
  );

  const getSeekerProfile = useCallback(
    (seekerId: number) => mockSeekers.find((s) => s.id === seekerId),
    []
  );

  const updateApplicantStatus = useCallback(
    (seekerId: number, jobId: string, status: Applicant["status"]) => {
      setApplicants((prev) =>
        prev.map((a) =>
          a.seekerId === seekerId && a.jobId === jobId ? { ...a, status } : a
        )
      );
    },
    []
  );

  if (!hydrated) return null;

  return (
    <RecruiterContext.Provider
      value={{
        jobs,
        addJob,
        updateJob,
        deleteJob,
        applicants,
        getApplicantsForJob,
        getSeekerProfile,
        updateApplicantStatus,
      }}
    >
      {children}
    </RecruiterContext.Provider>
  );
}

export function useRecruiter() {
  const ctx = useContext(RecruiterContext);
  if (!ctx) throw new Error("useRecruiter must be used within RecruiterProvider");
  return ctx;
}
