"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { playSoundEffect } from "@/lib/sound-effects"
import { createConfetti } from "@/lib/confetti"

interface Ship {
  id: string
  label: string
  x: number
  y: number
  dragging: boolean
  docked: boolean
  targetDock: string | null
}

interface DockingBay {
  id: string
  x: number
  y: number
  occupied: boolean
  label: string
}

interface DockingStationProps {
  onComplete: () => void
}

export default function DockingStation({ onComplete }: DockingStationProps) {
  const [ships, setShips] = useState<Ship[]>([])
  const [docks, setDocks] = useState<DockingBay[]>([])
  const [draggedId, setDraggedId] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [questionsAnswered, setQuestionsAnswered] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)
  const totalQuestions = 4

  useEffect(() => {
    if (!gameStarted) {
      initializeGame()
    }
  }, [gameStarted])

  const initializeGame = () => {
    // Create docking bays
    const newDocks: DockingBay[] = [
      { id: "dock-1", x: 100, y: 350, occupied: false, label: "Bay 1" },
      { id: "dock-2", x: 300, y: 350, occupied: false, label: "Bay 2" },
      { id: "dock-3", x: 500, y: 350, occupied: false, label: "Bay 3" },
      { id: "dock-4", x: 700, y: 350, occupied: false, label: "Bay 4" },
    ]
    setDocks(newDocks)

    // Create ships with random starting positions
    const shipLabels = ["α", "β", "γ", "δ"]
    const newShips: Ship[] = shipLabels.map((label, index) => ({
      id: `ship-${index}`,
      label,
      x: Math.random() * 300 + 100 + index * 150,
      y: Math.random() * 100 + 50,
      dragging: false,
      docked: false,
      targetDock: null,
    }))

    setShips(newShips)
    setGameStarted(true)
  }

  const handleMouseDown = (id: string) => {
    setDraggedId(id)
    setShips(ships.map((s) => (s.id === id ? { ...s, dragging: true } : s)))
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (draggedId) {
      const rect = e.currentTarget.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      setShips(ships.map((s) => (s.id === draggedId ? { ...s, x, y } : s)))
    }
  }

  const handleMouseUp = () => {
    if (draggedId) {
      const ship = ships.find((s) => s.id === draggedId)
      if (ship && !ship.docked) {
        const threshold = 50

        for (const dock of docks) {
          if (dock.occupied) continue

          const distance = Math.sqrt((ship.x - dock.x) ** 2 + (ship.y - dock.y) ** 2)

          if (distance < threshold) {
            playSoundEffect("success")
            setScore(score + 1)
            setQuestionsAnswered(questionsAnswered + 1)

            // Update ship to be docked
            setShips(
              ships.map((s) =>
                s.id === draggedId
                  ? { ...s, docked: true, targetDock: dock.id, x: dock.x, y: dock.y, dragging: false }
                  : s,
              ),
            )

            // Mark dock as occupied
            setDocks(docks.map((d) => (d.id === dock.id ? { ...d, occupied: true } : d)))

            if (questionsAnswered + 1 >= totalQuestions) {
              playSoundEffect("win")
              createConfetti()
              setTimeout(onComplete, 1000)
            }
            break
          }
        }
      }
      setDraggedId(null)
    }
  }

  const progress = (questionsAnswered / totalQuestions) * 100

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-8 p-4">
      {/* Progress Bar */}
      <div className="w-full max-w-md bg-gray-800 rounded-full h-4">
        <div
          className="bg-gradient-to-r from-cyan-500 to-blue-500 h-4 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Score Display */}
      <div className="text-white text-center">
        <p className="text-2xl font-bold">
          Ships Docked: {score}/{totalQuestions}
        </p>
        <p className="text-cyan-300">
          Progress: {questionsAnswered}/{totalQuestions}
        </p>
      </div>

      {/* Game Area */}
      <div
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="relative w-full max-w-4xl h-96 bg-gradient-to-b from-gray-900 via-slate-900 to-black border-2 border-cyan-500/50 rounded-lg overflow-hidden"
      >
        {/* Docking Bays */}
        {docks.map((dock) => (
          <div
            key={dock.id}
            className={`absolute w-16 h-12 border-2 rounded-lg flex items-center justify-center text-white font-bold text-xs transition-all ${
              dock.occupied
                ? "bg-green-600/80 border-green-400 shadow-lg shadow-green-500/50"
                : "bg-cyan-900/60 border-cyan-400"
            }`}
            style={{
              left: `${dock.x}px`,
              top: `${dock.y}px`,
              transform: "translate(-50%, -50%)",
            }}
          >
            {dock.label}
          </div>
        ))}

        {/* Ships */}
        {ships.map((ship) => (
          <div
            key={ship.id}
            onMouseDown={() => !ship.docked && handleMouseDown(ship.id)}
            className={`absolute w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all cursor-move ${
              ship.docked
                ? "bg-gradient-to-br from-green-400 to-emerald-600 cursor-default"
                : ship.dragging
                  ? "bg-gradient-to-br from-yellow-400 to-orange-500 shadow-lg shadow-yellow-400/50 scale-110"
                  : "bg-gradient-to-br from-blue-400 to-cyan-500 hover:shadow-lg hover:shadow-cyan-400/50"
            }`}
            style={{
              left: `${ship.x}px`,
              top: `${ship.y}px`,
              transform: "translate(-50%, -50%)",
              border: "2px solid rgba(255, 255, 255, 0.8)",
            }}
          >
            {ship.label}
          </div>
        ))}

        {/* Grid pattern background */}
        <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="cyan" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Instructions */}
      <div className="text-center text-cyan-300">
        <p className="font-semibold">Drag each ship to an empty docking bay to complete your mission!</p>
        <p className="text-sm">Ships can only dock once. Find all four bays to win!</p>
      </div>
    </div>
  )
}
