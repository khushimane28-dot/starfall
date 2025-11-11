"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"
import { useState } from "react"
import RewardsDisplay from "@/components/rewards-display"
import WordScramble from "@/components/games/word-scramble"
import AIGuide from "@/components/ai-guide"

export default function LessonPage({ params }: { params: { id: string } }) {
  const lessonId = Number.parseInt(params.id)
  const [stars, setStars] = useState(200)

  const renderGame = () => {
    if (lessonId === 2) {
      return <WordScramble onComplete={() => setStars(stars + 10)} />
    }
    return <div className="text-white text-center py-20">Coming soon!</div>
  }

  return (
    <main className="min-h-screen bg-black">
      <Header />
      <RewardsDisplay stars={stars} />
      <AIGuide subject="english" />

      <section className="relative py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/english"
            className="inline-block mb-8 px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full transition-all"
          >
            ← Back to Lessons
          </Link>

          {renderGame()}
        </div>
      </section>

      <Footer />
    </main>
  )
}
