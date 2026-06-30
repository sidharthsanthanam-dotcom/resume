"use client";

import { useDatabase } from "@/context/DatabaseContext";
import {
  ClipboardList,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  Sparkles,
  Briefcase,
  Building,
  Calendar,
} from "lucide-react";
import Link from "next/link";

const statusConfig: Record<
  string,
  { label: string; icon: React.ElementType; color: string; bg: string }
> = {
  applied: {
    label: "Applied",
    icon: Clock,
    color: "text-blue-400",
    bg: "bg-blue-500/15",
  },
  shortlisted: {
    label: "Shortlisted",
    icon: CheckCircle2,
    color: "text-emerald-400",
    bg: "bg-emerald-500/15",
  },
  interviewed: {
    label: "Interviewed",
    icon: Sparkles,
    color: "text-purple-400",
    bg: "bg-purple-500/15",
  },
  rejected: {
    label: "Rejected",
    icon: XCircle,
    color: "text-red-400",
    bg: "bg-red-500/15",
  },
};

export default function ApplicationsPage() {
  const { appliedJobs } = useDatabase();

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white">My Applications</h1>
        <p className="text-slate-400 text-sm mt-1">
          Track the status of all your job applications
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          {
            label: "Total Applied",
            value: appliedJobs.length,
            color: "text-blue-400",
            bg: "bg-blue-500/10",
          },
          {
            label: "Shortlisted",
            value: appliedJobs.filter((j) => j.status === "shortlisted").length,
            color: "text-emerald-400",
            bg: "bg-emerald-500/10",
          },
          {
            label: "Interviewed",
            value: appliedJobs.filter((j) => j.status === "interviewed").length,
            color: "text-purple-400",
            bg: "bg-purple-500/10",
          },
          {
            label: "Avg. AI Score",
            value: appliedJobs.length
              ? `${Math.round(appliedJobs.reduce((s, j) => s + j.aiScore, 0) / appliedJobs.length)}%`
              : "—",
            color: "text-indigo-400",
            bg: "bg-indigo-500/10",
          },
        ].map((stat) => (
          <div key={stat.label} className="card-glass rounded-xl p-4">
            <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Applications list */}
      {appliedJobs.length === 0 ? (
        <div className="card-glass rounded-2xl p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-slate-700/30 flex items-center justify-center mx-auto">
            <ClipboardList className="w-8 h-8 text-slate-500" />
          </div>
          <h3 className="text-xl font-semibold text-slate-300">No applications yet</h3>
          <p className="text-slate-500 max-w-md mx-auto">
            Browse available jobs and start applying to track your applications here.
          </p>
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all"
          >
            <Briefcase className="w-4 h-4" /> Browse Jobs
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {appliedJobs.map((app) => {
            const config = statusConfig[app.status] || statusConfig.applied;
            const StatusIcon = config.icon;
            return (
              <div
                key={app.jobId}
                className="card-glass rounded-xl p-5 card-glass-hover flex flex-col md:flex-row md:items-center gap-4"
              >
                {/* Icon */}
                <div className="w-11 h-11 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                  <Building className="w-5 h-5 text-indigo-400" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-semibold text-white truncate">
                    {app.jobTitle}
                  </h3>
                  <p className="text-sm text-slate-400">{app.company}</p>
                </div>

                {/* Date */}
                <div className="flex items-center gap-1.5 text-xs text-slate-500 shrink-0">
                  <Calendar className="w-3.5 h-3.5" />
                  {app.appliedDate}
                </div>

                {/* AI Score */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="text-sm font-semibold text-indigo-300">
                    {app.aiScore}%
                  </span>
                </div>

                {/* Status badge */}
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium shrink-0 ${config.bg} ${config.color}`}
                >
                  <StatusIcon className="w-3.5 h-3.5" />
                  {config.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
