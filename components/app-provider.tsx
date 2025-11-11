
"use client"

import { useProgress } from "@/hooks/use-progress";
import LoginScreen from "@/components/login-screen";
import type React from "react";

export default function AppProvider({ children }: { children: React.ReactNode }) {
  const { user, progress, isLoading, reloadProgress } = useProgress();

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center">
        <div className="text-white text-2xl animate-pulse">Loading Starfall...</div>
      </div>
    );
  }

  // If there is no user, or if there is a user but no progress document in firestore, show login.
  if (!user || !progress) {
    return <LoginScreen onLoginSuccess={reloadProgress} />;
  }

  return <>{children}</>;
}
