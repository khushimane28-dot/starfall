
"use client"

import { useState, useEffect, useCallback } from "react";
import { getProgress, addStars, completeLesson, type UserProgress } from "@/lib/storage";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  const fetchProgress = useCallback(async () => {
    setIsLoading(true);
    const progressData = await getProgress();
    setProgress(progressData);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      if (user) {
        fetchProgress();
      } else {
        setProgress(null);
        setIsLoading(false);
      }
    });
    return () => unsubscribe();
  }, [fetchProgress]);

  const updateStars = useCallback(async (amount: number) => {
    const updated = await addStars(amount);
    setProgress(updated);
  }, []);

  const markLessonComplete = useCallback(async (lessonId: number, subject: string) => {
    const updated = await completeLesson(lessonId, subject);
    setProgress(updated);
  }, []);

  return {
    progress,
    isLoading,
    user,
    updateStars,
    markLessonComplete,
    reloadProgress: fetchProgress,
  };
}
