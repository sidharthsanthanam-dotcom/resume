"use client";

import Link from "next/link";
import { useDatabase } from "@/context/DatabaseContext";
import {
  Briefcase,
  User,
  ClipboardList,
  TrendingUp,
  Sparkles,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Zap,
} from "lucide-react";

export default function HomePage() {
  const { profile, isProfileComplete, appliedJobs } = useDatabase();

  const greeting = profile.fullName
    ? `Welcome back, ${profile.fullName.split(" ")[0]}!`
    : "Welcome to JobSeeker Pro!";

  // Calculate profile completeness percentage
  const fields = [
    profile.fullName,
    profile.email,
    profile.phone,
    profile.dateOfBirth,
    profile.gender,
    profile.linkedinUrl,
    profile.githubUrl,
    profile.cgpa,
    profile.degree,
    profile.branch,
    profile.university,
    profile.passoutYear,
    profile.skills.length > 0 ? "yes" : "",
    profile.certificates.length > 0 ? "yes" : "",
    profile.internships.length > 0 ? "yes" : "",
    profile.experienceYears,
  ];
  const filled = fields.filter((f) => f && String(f).trim()).length;
  const completionPct = Math.round((filled / fields.length) * 100);

  const stats = [
    {
      label: "Profile Completion",
      value: `${completionPct}%`,
      icon: User,
      gradient: "from-indigo-500 to-purple-500",
      bg: "bg-indigo-500/10",
    },
    {
      label: "Applications Sent",
      value: appliedJobs.length,
      icon: ClipboardList,
      gradient: "from-emerald-500 to-teal-500",
      bg: "bg-emerald-500/10",
    },
    {
      label: "Shortlisted",
      value: appliedJobs.filter((j) => j.status === "shortlisted").length,
      icon: TrendingUp,
      gradient: "from-amber-500 to-orange-500",
      bg: "bg-amber-500/10",
    },
    {
      label: "Interviewed",
      value: appliedJobs.filter((j) => j.status === "interviewed").length,
      icon: Zap,
      gradient: "from-cyan-500 to-blue-500",
      bg: "bg-cyan-500/10",
    },
  ];


  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-8">
      {/* Hero / Greeting */}
      <div className="relative overflow-hidden rounded-2xl card-glass p-8 md:p-10">
        <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <span className="text-xs font-medium text-indigo-400 uppercase tracking-wider">
              Dashboard
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{greeting}</h1>
          <p className="text-slate-400 text-lg max-w-xl">
            {isProfileComplete
              ? "Your profile is complete. Browse jobs and start applying!"
              : "Complete your profile to unlock job recommendations and apply to positions."}
          </p>
        </div>
      </div>

      {/* Profile Incomplete Banner */}
      {!isProfileComplete && (
        <div className="rounded-xl bg-amber-500/10 border border-amber-500/20 p-5 flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="text-amber-300 font-semibold mb-1">
              Profile Incomplete — {completionPct}% done
            </h3>
            <p className="text-amber-200/70 text-sm mb-3">
              All fields are mandatory. Complete your profile to browse and apply for jobs.
            </p>
            <Link
              href="/profile"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 text-sm font-medium transition-all"
            >
              Complete Profile <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}

      {isProfileComplete && (
        <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-5 flex items-center gap-4">
          <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
          <div>
            <h3 className="text-emerald-300 font-semibold">Profile Complete!</h3>
            <p className="text-emerald-200/70 text-sm">
              You&#39;re all set to browse and apply for jobs.
            </p>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="card-glass rounded-xl p-5 card-glass-hover"
            >
              <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 bg-gradient-to-br ${stat.gradient} bg-clip-text`} style={{ color: "inherit" }} />
              </div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-slate-400 mt-1">{stat.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
