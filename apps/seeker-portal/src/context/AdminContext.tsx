"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface RecruiterAccount {
  id: string;
  name: string;
  email: string;
  passwordHash: string; // Storing plain text just for the mock, labeled hash for semantics
  createdAt: string;
}

interface AdminContextType {
  recruiters: RecruiterAccount[];
  addRecruiter: (account: Omit<RecruiterAccount, "id" | "createdAt">) => void;
  deleteRecruiter: (id: string) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

const ADMIN_RECRUITERS_KEY = "admin_recruiters_db";

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [recruiters, setRecruiters] = useState<RecruiterAccount[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(ADMIN_RECRUITERS_KEY);
      if (saved) {
        setRecruiters(JSON.parse(saved));
      }
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(ADMIN_RECRUITERS_KEY, JSON.stringify(recruiters));
    }
  }, [recruiters, hydrated]);

  const addRecruiter = (account: Omit<RecruiterAccount, "id" | "createdAt">) => {
    const newAccount: RecruiterAccount = {
      ...account,
      id: `rec-${Date.now()}`,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setRecruiters(prev => [...prev, newAccount]);
  };

  const deleteRecruiter = (id: string) => {
    setRecruiters(prev => prev.filter(r => r.id !== id));
  };

  if (!hydrated) return null;

  return (
    <AdminContext.Provider value={{ recruiters, addRecruiter, deleteRecruiter }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
}
