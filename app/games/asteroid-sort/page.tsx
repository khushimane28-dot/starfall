"use client"

import { useState } from "react"
import Link from "next/link"
import { GameShell } from "@/components/game-shell"
import AsteroidSort from "@/components/games/asteroid-sort"

export default function AsteroidSortPage() {
  const [gameCompleted, setGameCompleted] = useState(false)

  const handleComplete = () => {
    setGameCompleted(true)
  }

  if (gameCompleted) {
    return (
      <GameShell title="Asteroid Sort Complete!" description="Great job mastering fractions!">
        <div className="flex flex-col items-center justify-center min-h-96 gap-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-white mb-4">🎉 Excellent Work!</h2>
            <p className="text-cyan-300 text-lg mb-8">You successfully sorted all the asteroids!</p>
            <Link
              href="/games"
              className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full transition-all transform hover:scale-105"
            >
              Back to Games
            </Link>
          </div>
        </div>
      </GameShell>
    )
  }

  return (
    <GameShell
      title="Asteroid Sort"
      description="Sort fractions by dragging asteroids to the correct zones"
      onComplete={handleComplete}
    >
      <AsteroidSort onComplete={handleComplete} />
    </GameShell>
  )
}
