"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"
import { useState } from "react"
import RewardsDisplay from "@/components/rewards-display"
import MathQuiz from "@/components/games/math-quiz"
import MultiplicationQuiz from "@/components/games/multiplication-quiz"
import GeometryAngles from "@/components/games/geometry-angles"
import AIGuide from "@/components/ai-guide"

export default function LessonPage({ params: { id } }: { params: { id: string } }) {
  const lessonId = Number.parseInt(id)
  const [stars, setStars] = useState(150)

  const renderGame = () => {
    switch (lessonId) {
      case 1:
        return <MathQuiz onComplete={() => setStars(stars + 10)} />
      case 2:
        return <MultiplicationQuiz onComplete={() => setStars(stars + 10)} />
      case 3:
        return <MathQuiz onComplete={() => setStars(stars + 10)} />
      case 4:
        return <GeometryAngles onComplete={() => setStars(stars + 10)} />
      default:
        return <div className="text-white text-center py-20">Coming soon!</div>
    }
  }

  return (
    <main className="min-h-screen bg-black">
      <Header />
      <RewardsDisplay stars={stars} />
      <AIGuide subject="math" />

      <section className="relative py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/math"
            className="inline-block mb-8 px-6 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-full transition-all"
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
