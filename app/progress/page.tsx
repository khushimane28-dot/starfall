"use client"

import Header from "@/components/header";
import Footer from "@/components/footer";
import RewardsDisplay from "@/components/rewards-display";
import BadgesDisplay from "@/components/badges-display";
import { useProgress } from "@/hooks/use-progress";
import Link from "next/link";

export default function ProgressPage() {
  const { progress, isLoading } = useProgress();

  if (isLoading) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </main>
    );
  }

  if (!progress) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl">Please sign in to view your progress.</div>
      </main>
    );
  }

  const completionPercentage = Math.min(Math.round((progress.completedLessons.length / 20) * 100), 100);

  return (
    <main className="min-h-screen bg-black">
      <Header />
      <RewardsDisplay stars={progress.stars} showLevel={true} />

      <section className="relative py-12 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold text-white">{progress.stars}</div>
              <p className="text-gray-200 mt-2">Total Stars Earned</p>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold text-white">{progress.level}</div>
              <p className="text-gray-200 mt-2">Current Level</p>
            </div>

            <div className="bg-gradient-to-br from-cyan-600 to-teal-600 rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold text-white">{progress.completedLessons.length}</div>
              <p className="text-gray-200 mt-2">Lessons Completed</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="bg-black/80 backdrop-blur-sm border-2 border-yellow-400 rounded-2xl p-6 mb-8">
            <h3 className="text-white font-bold mb-3">Overall Progress</h3>
            <div className="w-full bg-gray-800 rounded-full h-6 overflow-hidden">
              <div
                className="bg-gradient-to-r from-purple-500 to-blue-500 h-full transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
            <p className="text-gray-400 text-sm mt-2">{completionPercentage}% Complete</p>
          </div>

          {/* Badges */}
          <BadgesDisplay badges={progress.badges} />

          {/* Back Button */}
          <div className="text-center mt-8">
            <Link
              href="/"
              className="inline-block px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-full transition-all"
            >
              ← Back Home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}