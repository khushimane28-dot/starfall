"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { playSoundEffect } from "@/lib/sound-effects"
import { createConfetti } from "@/lib/confetti"

interface Asteroid {
  id: string
  fraction: string
  numerator: number
  denominator: number
  category: "less-than-half" | "equal-half" | "more-than-half"
  x: number
  y: number
  dragging: boolean
}

interface AsteroidSortProps {
  onComplete: () => void
}

export default function AsteroidSort({ onComplete }: AsteroidSortProps) {
  const [asteroids, setAsteroids] = useState<Asteroid[]>([])
  const [score, setScore] = useState(0)
  const [questionsAnswered, setQuestionsAnswered] = useState(0)
  const [draggedId, setDraggedId] = useState<string | null>(null)
  const [gameStarted, setGameStarted] = useState(false)
  const totalQuestions = 5

  const categoryZones = {
    "less-than-half": { x: 100, y: 400, label: "< 1/2", color: "from-red-600 to-orange-500" },
    "equal-half": { x: 400, y: 400, label: "= 1/2", color: "from-yellow-600 to-amber-500" },
    "more-than-half": { x: 700, y: 400, label: "> 1/2", color: "from-green-600 to-emerald-500" },
  }

  const fractionProblems = [
    { numerator: 1, denominator: 4, category: "less-than-half" as const },
    { numerator: 1, denominator: 2, category: "equal-half" as const },
    { numerator: 3, denominator: 4, category: "more-than-half" as const },
    { numerator: 2, denominator: 5, category: "less-than-half" as const },
    { numerator: 5, denominator: 8, category: "more-than-half" as const },
  ]

  const initializeGame = () => {
    const randomFraction = fractionProblems[Math.floor(Math.random() * fractionProblems.length)]
    const newAsteroid: Asteroid = {
      id: `asteroid-${Date.now()}`,
      fraction: `${randomFraction.numerator}/${randomFraction.denominator}`,
      numerator: randomFraction.numerator,
      denominator: randomFraction.denominator,
      category: randomFraction.category,
      x: Math.random() * 600 + 100,
      y: 100,
      dragging: false,
    }
    setAsteroids([newAsteroid])
    setGameStarted(true)
  }

  useEffect(() => {
    if (!gameStarted) {
      initializeGame()
    }
  }, [gameStarted])

  const handleMouseDown = (id: string) => {
    setDraggedId(id)
    setAsteroids(asteroids.map((a) => (a.id === id ? { ...a, dragging: true } : a)))
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (draggedId) {
      const rect = e.currentTarget.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      setAsteroids(asteroids.map((a) => (a.id === draggedId ? { ...a, x, y } : a)))
    }
  }

  const handleMouseUp = () => {
    if (draggedId) {
      const asteroid = asteroids.find((a) => a.id === draggedId)
      if (asteroid) {
        const threshold = 80

        for (const [categoryKey, zone] of Object.entries(categoryZones)) {
          const distance = Math.sqrt((asteroid.x - zone.x) ** 2 + (asteroid.y - zone.y) ** 2)

          if (distance < threshold) {
            if (categoryKey === asteroid.category) {
              playSoundEffect("success")
              setScore(score + 1)
            } else {
              playSoundEffect("click")
            }
            setQuestionsAnswered(questionsAnswered + 1)

            if (questionsAnswered + 1 >= totalQuestions) {
              playSoundEffect("win")
              createConfetti()
              setTimeout(onComplete, 1000)
            } else {
              setAsteroids([])
              setGameStarted(false)
            }
            break
          }
        }
      }
      setDraggedId(null)
    }
  }

  const asteroid = asteroids[0]
  const progress = (questionsAnswered / totalQuestions) * 100

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-8 p-4">
      {/* Progress Bar */}
      <div className="w-full max-w-md bg-gray-800 rounded-full h-4">
        <div
          className="bg-gradient-to-r from-purple-500 to-blue-500 h-4 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Score Display */}
      <div className="text-white text-center">
        <p className="text-2xl font-bold">
          Score: {score}/{totalQuestions}
        </p>
        <p className="text-cyan-300">
          Questions: {questionsAnswered}/{totalQuestions}
        </p>
      </div>

      {/* Game Area */}
      <div
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="relative w-full max-w-2xl h-96 bg-gradient-to-b from-blue-950/50 to-black/80 border-2 border-cyan-500/50 rounded-lg overflow-hidden"
      >
        {/* Draggable Asteroid */}
        {asteroid && (
          <div
            onMouseDown={() => handleMouseDown(asteroid.id)}
            className={`absolute w-20 h-20 cursor-move transition-shadow ${
              asteroid.dragging ? "shadow-lg shadow-cyan-400" : ""
            }`}
            style={{
              left: `${asteroid.x}px`,
              top: `${asteroid.y}px`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center font-bold text-lg text-black shadow-lg border-2 border-yellow-300">
              {asteroid.fraction}
            </div>
          </div>
        )}
      </div>

      {/* Category Zones */}
      <div className="flex gap-8 justify-center flex-wrap">
        {Object.entries(categoryZones).map(([key, zone]) => (
          <div key={key} className="text-center">
            <div
              className={`w-24 h-24 bg-gradient-to-br ${zone.color} rounded-lg flex items-center justify-center text-white font-bold text-lg border-2 border-white/50`}
            >
              {zone.label}
            </div>
            <p className="text-cyan-300 text-sm mt-2">Drag here</p>
          </div>
        ))}
      </div>

      {/* Instructions */}
      <div className="text-center text-cyan-300">
        <p className="font-semibold">Drag the asteroid to the correct category!</p>
      </div>
    </div>
  )
}
