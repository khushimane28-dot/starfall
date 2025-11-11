"use client"

import Header from "@/components/header";
import Footer from "@/components/footer";
import { getProgress, resetProgress, UserProgress } from "@/lib/storage";
import { useState, useEffect } from "react";
import Link from "next/link";
import RewardsDisplay from "@/components/rewards-display";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";

const lessonDescriptions = {
  "math-1": "Converting: Students practice converting between different number representations and units.",
  "math-2": "Division: Learn division strategies and practice problems with visual aids.",
  "math-3": "Area & Volume: Explore measurement concepts through interactive activities.",
  "math-4": "Geometry: Master angles, shapes, and spatial reasoning.",
  "english-1": "Phonics: Build foundational reading skills through sound-letter correspondence.",
  "english-2": "Word Match: Practice vocabulary and word recognition.",
  "english-3": "Sentences: Develop understanding of sentence structure and grammar.",
  "english-4": "Stories: Engage with narrative comprehension and creative thinking.",
};

export default function TeacherPage() {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      if (user) {
        getProgress().then(setProgress);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleResetProgress = async () => {
    if (confirm("Reset all student progress?")) {
      await resetProgress();
      const newProgress = await getProgress();
      setProgress(newProgress);
    }
  };

  if (!user) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl">Please sign in to view this page.</div>
      </main>
    );
  }

  if (!progress) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </main>
    );
  }

  const completedCount = progress.completedLessons.length;
  const totalLessons = 14;
  const completionPercentage = Math.round((completedCount / totalLessons) * 100);

  return (
    <main className="min-h-screen bg-black">
      <Header />
      <RewardsDisplay stars={progress.stars} showLevel={false} />

      <section className="relative py-12 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Teacher Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Parent/Teacher Dashboard</h1>
            <p className="text-gray-400">Monitor student progress and learning insights</p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-6 text-white">
              <div className="text-3xl font-bold">{progress.stars}</div>
              <p className="text-sm text-gray-200 mt-2">Total Stars</p>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-6 text-white">
              <div className="text-3xl font-bold">{progress.level}</div>
              <p className="text-sm text-gray-200 mt-2">Current Level</p>
            </div>
            <div className="bg-gradient-to-br from-cyan-600 to-teal-600 rounded-2xl p-6 text-white">
              <div className="text-3xl font-bold">{completedCount}</div>
              <p className="text-sm text-gray-200 mt-2">Lessons Completed</p>
            </div>
            <div className="bg-gradient-to-br from-teal-600 to-green-600 rounded-2xl p-6 text-white">
              <div className="text-3xl font-bold">{progress.badges.length}</div>
              <p className="text-sm text-gray-200 mt-2">Badges Earned</p>
            </div>
          </div>

          {/* Progress Section */}
          <div className="bg-black/80 backdrop-blur-sm border-2 border-purple-400 rounded-2xl p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Overall Progress</h2>
            <div className="w-full bg-gray-800 rounded-full h-6 overflow-hidden mb-3">
              <div
                className="bg-gradient-to-r from-purple-500 to-green-500 h-full transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
            <p className="text-gray-300">
              {completedCount} of {totalLessons} lessons completed ({completionPercentage}%)
            </p>
          </div>

          {/* Completed Lessons */}
          <div className="bg-black/80 backdrop-blur-sm border-2 border-blue-400 rounded-2xl p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Completed Lessons</h2>
            {progress.completedLessons.length === 0 ? (
              <p className="text-gray-400">No lessons completed yet</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {progress.completedLessons.map((lessonId: string) => {
                  const description = lessonDescriptions[lessonId as keyof typeof lessonDescriptions];
                  return (
                    <div key={lessonId} className="bg-gray-800 rounded-lg p-4">
                      <h3 className="text-white font-bold capitalize mb-2">{lessonId}</h3>
                      <p className="text-sm text-gray-400">{description || "Lesson completed"}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Badges Section */}
          {progress.badges.length > 0 && (
            <div className="bg-black/80 backdrop-blur-sm border-2 border-yellow-400 rounded-2xl p-6 mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Badges Earned</h2>
              <div className="flex flex-wrap gap-3">
                {progress.badges.map((badge: string) => (
                  <div
                    key={badge}
                    className="bg-yellow-400/20 border border-yellow-400 rounded-full px-4 py-2 text-yellow-400 font-bold text-sm"
                  >
                    {badge.toUpperCase()}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Learning Recommendations */}
          <div className="bg-black/80 backdrop-blur-sm border-2 border-green-400 rounded-2xl p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Learning Insights</h2>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start">
                <span className="text-green-400 mr-3">✓</span>
                <span>Student has earned {progress.stars} stars - keep encouraging practice!</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3">✓</span>
                <span>Completed {completionPercentage}% of available lessons</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3">✓</span>
                <span>Current level: {progress.level} - Great progress!</span>
              </li>
              {progress.badges.length === 0 && (
                <li className="flex items-start">
                  <span className="text-yellow-400 mr-3">→</span>
                  <span>Complete 5 lessons to earn the "Quick Learner" badge</span>
                </li>
              )}
            </ul>
          </div>

          {/* Admin Controls */}
          <div className="bg-black/80 backdrop-blur-sm border-2 border-red-400 rounded-2xl p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Admin Controls</h2>
            <button
              onClick={handleResetProgress}
              className="bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-6 rounded-lg transition-all"
            >
              Reset All Progress
            </button>
            <p className="text-sm text-gray-400 mt-3">Warning: This action cannot be undone</p>
          </div>

          {/* Navigation */}
          <div className="flex gap-4 justify-center">
            <Link
              href="/"
              className="px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-full transition-all"
            >
              Back to Home
            </Link>
            <Link
              href="/progress"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full transition-all"
            >
              View Student Progress
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}