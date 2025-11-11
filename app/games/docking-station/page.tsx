"use client"

import { useState } from "react"
import Link from "next/link"
import { GameShell } from "@/components/game-shell"
import DockingStation from "@/components/games/docking-station"

export default function DockingStationPage() {
  const [gameCompleted, setGameCompleted] = useState(false)

  const handleComplete = () => {
    setGameCompleted(true)
  }

  if (gameCompleted) {
    return (
      <GameShell title="Docking Station Complete!" description="All ships successfully docked!">
        <div className="flex flex-col items-center justify-center min-h-96 gap-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-white mb-4">🚀 Mission Accomplished!</h2>
            <p className="text-cyan-300 text-lg mb-8">All ships have been successfully docked at the station!</p>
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
      title="Docking Station"
      description="Guide all ships to their designated bays"
      onComplete={handleComplete}
    >
      <DockingStation onComplete={handleComplete} />
    </GameShell>
  )
}
