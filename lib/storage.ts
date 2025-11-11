
"use client"

import { auth, db } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { signInAnonymously } from "firebase/auth";

export interface UserProgress {
  name: string;
  grade: string;
  stars: number;
  level: number;
  completedLessons: string[];
  badges: string[];
  lastUpdated: number;
  moonProgress?: Record<
    string,
    {
      stars: number;
      completedFractions: string[];
      unlockedMini: boolean;
      lastUpdated: number;
    }
  >;
}

const DEFAULT_PROGRESS: UserProgress = {
  name: "Anonymous",
  grade: "N/A",
  stars: 0,
  level: 1,
  completedLessons: [],
  badges: [],
  lastUpdated: Date.now(),
  moonProgress: {},
};

export const createAnonymousUser = async (name: string, grade: string): Promise<UserProgress> => {
  const userCredential = await signInAnonymously(auth);
  const user = userCredential.user;

  if (user) {
    const newProgress: UserProgress = {
      ...DEFAULT_PROGRESS,
      name,
      grade,
      lastUpdated: Date.now(),
    };
    const docRef = doc(db, "progress", user.uid);
    await setDoc(docRef, newProgress);
    return newProgress;
  }
  
  // Fallback in case anonymous sign-in fails
  return { ...DEFAULT_PROGRESS, name, grade };
};

export const getProgress = async (): Promise<UserProgress | null> => {
  const user = auth.currentUser;
  if (!user) return null;

  const docRef = doc(db, "progress", user.uid);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return docSnap.data() as UserProgress;
  } else {
    // This case might happen if a user exists in auth but not in firestore.
    // We can return null and let the UI handle creating a new user profile.
    return null;
  }
};

export const saveProgress = async (progress: UserProgress) => {
  const user = auth.currentUser;
  if (!user) return;

  const docRef = doc(db, "progress", user.uid);
  await setDoc(docRef, {
    ...progress,
    lastUpdated: Date.now(),
  });
};

export const addStars = async (amount: number): Promise<UserProgress | null> => {
  const progress = await getProgress();
  if (!progress) return null;

  const newStars = progress.stars + amount;
  const newLevel = Math.floor(newStars / 100) + 1;

  const updatedProgress: UserProgress = {
    ...progress,
    stars: newStars,
    level: newLevel,
  };

  await saveProgress(updatedProgress);
  return updatedProgress;
};

export const completeLesson = async (lessonId: number, subject: string): Promise<UserProgress | null> => {
  const progress = await getProgress();
  if (!progress) return null;
  
  const uniqueId = `${subject}-${lessonId}`;

  if (!progress.completedLessons.includes(uniqueId)) {
    progress.completedLessons.push(uniqueId);

    if (progress.completedLessons.length === 5 && !progress.badges.includes("quick-learner")) {
      progress.badges.push("quick-learner");
    }
    if (progress.completedLessons.length === 10 && !progress.badges.includes("star-student")) {
      progress.badges.push("star-student");
    }
  }

  await saveProgress(progress);
  return progress;
};

export const resetProgress = async () => {
  const user = auth.currentUser;
  if (!user) return;

  const progress = await getProgress();
  const docRef = doc(db, "progress", user.uid);
  await setDoc(docRef, {
    ...DEFAULT_PROGRESS,
    name: progress?.name || "Anonymous",
    grade: progress?.grade || "N/A",
  });
};

// --- Per-moon progress helpers ---

export const getMoonProgress = async (moonId: string) => {
  const progress = await getProgress();
  if (!progress) return null;
  const moon = progress.moonProgress && progress.moonProgress[moonId];
  return (
    moon || {
      stars: 0,
      completedFractions: [],
      unlockedMini: false,
      lastUpdated: Date.now(),
    }
  );
};

export const saveMoonProgress = async (moonId: string, data: { stars: number; completedFractions: string[]; unlockedMini?: boolean }) => {
  const progress = await getProgress();
  if (!progress) return;

  const existing = progress.moonProgress || {};
  existing[moonId] = {
    stars: data.stars,
    completedFractions: data.completedFractions,
    unlockedMini: !!data.unlockedMini,
    lastUpdated: Date.now(),
  };

  const updated: UserProgress = {
    ...progress,
    moonProgress: existing,
  };

  await saveProgress(updated);
  return existing[moonId];
};

export const addMoonFraction = async (moonId: string, fraction: string, awardStar = 1) => {
  const progress = await getProgress();
  if (!progress) return;

  const existing = progress.moonProgress || {};
  const moon = existing[moonId] || { stars: 0, completedFractions: [], unlockedMini: false, lastUpdated: Date.now() };

  if (!moon.completedFractions.includes(fraction)) {
    moon.completedFractions.push(fraction);
    moon.stars = moon.stars + awardStar;
  }

  existing[moonId] = { ...moon, lastUpdated: Date.now() };

  const updatedProgress: UserProgress = {
    ...progress,
    moonProgress: existing,
  };

  updatedProgress.stars = (updatedProgress.stars || 0) + awardStar;

  await saveProgress(updatedProgress);
  return existing[moonId];
};

export const unlockMoonMini = async (moonId: string) => {
  const progress = await getProgress();
  if (!progress) return;

  const existing = progress.moonProgress || {};
  const moon = existing[moonId] || { stars: 0, completedFractions: [], unlockedMini: false, lastUpdated: Date.now() };
  moon.unlockedMini = true;
  existing[moonId] = { ...moon, lastUpdated: Date.now() };
  const updatedProgress: UserProgress = { ...progress, moonProgress: existing };
  await saveProgress(updatedProgress);
  return existing[moonId];
};

export const addBadge = async (badge: string) => {
  const progress = await getProgress();
  if (!progress || !progress.badges) return [];
  
  if (!progress.badges.includes(badge)) {
    progress.badges.push(badge);
    await saveProgress(progress);
  }
  return progress.badges;
};
