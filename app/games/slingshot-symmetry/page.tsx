"use client"

import { useState, useEffect } from "react"
import { GameShell } from "@/components/game-shell"
import { HUDPanels } from "@/components/hud-panels"
import { gameAudio } from "@/lib/game-audio"
import { saveGameScore, getGameHighScore } from "@/lib/game-utils"

interface Shape {
  type: "rectangle" | "triangle" | "star"
  lines: number[] // Valid symmetry line indices
}

const shapes: Shape[] = [
  { type: "rectangle", lines: [0, 1] }, // Vertical and horizontal
  { type: "triangle", lines: [0] }, // Vertical only
  { type: "star", lines: [0, 1, 2, 3] }, // All four directions
]

export default function SlingshotSymmetry() {
  const [shieldPower, setShieldPower] = useState(100)
  const [batteryPower, setBatteryPower] = useState(100)
  const [score, setScore] = useState(0)
  const [level, setLevel] = useState(1)
  const [gameOver, setGameOver] = useState(false)
  const [currentShape, setCurrentShape] = useState<Shape>(shapes[0])
  const [selectedLines, setSelectedLines] = useState<boolean[]>([false, false, false, false])
  const [feedback, setFeedback] = useState("")
  const [showSuccess, setShowSuccess] = useState(false)
  const [highScore, setHighScore] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setHighScore(getGameHighScore("slingshot-symmetry"))
    generateShape()
    gameAudio.speak("Find all lines of symmetry in the shape!")
  }, [])

  const generateShape = () => {
    const shape = shapes[Math.floor(Math.random() * shapes.length)]
    setCurrentShape(shape)
    setSelectedLines([false, false, false, false])
    setFeedback("")
  }

  const toggleLine = (index: number) => {
    if (showSuccess || gameOver) return
    gameAudio.playClick()
    const newSelected = [...selectedLines]
    newSelected[index] = !newSelected[index]
    setSelectedLines(newSelected)
  }

  const handleSubmit = () => {
    gameAudio.playClick()

    const correct =
      currentShape.lines.length === 0 || selectedLines.every((s, i) => s === currentShape.lines.includes(i))

    if (correct) {
      gameAudio.playSuccess()
      gameAudio.speak("Perfect symmetry!")
      setShowSuccess(true)
      setFeedback("Well Done!")

      const newScore = score + 100
      setBatteryPower(Math.min(100, batteryPower + 10))
      setScore(newScore)

      if (newScore % 300 === 0) {
        setLevel(level + 1)
        gameAudio.speak("Level up!")
      }

      setTimeout(() => {
        setShowSuccess(false)
        generateShape()
      }, 1500)
    } else {
      gameAudio.playFailure()
      gameAudio.speak("Try again!")
      setFeedback("Incorrect! Try again.")

      const newShield = Math.max(0, shieldPower - 15)
      setShieldPower(newShield)

      if (newShield === 0) {
        setGameOver(true)
        saveGameScore("slingshot-symmetry", score)
        gameAudio.speak("Game over!")
      }
    }
  }

  if (!mounted) return null

  return (
    <GameShell title="Slingshot Symmetry" description="Find all lines of symmetry in the shape!">
      <HUDPanels shieldPower={shieldPower} batteryPower={batteryPower} score={score} level={level} />

      {!gameOver ? (
        <div className="min-h-screen flex flex-col items-center justify-center relative p-4">
          {/* Shape display */}
          <div className="mb-12">
            <svg
              width="300"
              height="300"
              viewBox="0 0 300 300"
              className="border-2 border-green-400 rounded-lg p-4 bg-black/60"
            >
              {/* Symmetry lines (hidden until answer) */}
              {selectedLines.map(
                (selected, idx) =>
                  selected && (
                    <line
                      key={`line-${idx}`}
                      x1={idx === 0 ? 150 : idx === 1 ? 0 : idx === 2 ? 300 : 0}
                      y1={idx === 0 ? 0 : idx === 1 ? 150 : idx === 2 ? 0 : 300}
                      x2={idx === 0 ? 150 : idx === 1 ? 300 : idx === 2 ? 300 : 0}
                      y2={idx === 0 ? 300 : idx === 1 ? 150 : idx === 2 ? 0 : 300}
                      stroke="#22c55e"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                    />
                  ),
              )}

              {/* Shape rendering */}
              {currentShape.type === "rectangle" && (
                <rect x="50" y="75" width="200" height="150" fill="#fbbf24" opacity="0.7" />
              )}
              {currentShape.type === "triangle" && (
                <polygon points="150,50 250,250 50,250" fill="#fbbf24" opacity="0.7" />
              )}
              {currentShape.type === "star" && (
                <polygon
                  points="150,30 180,120 270,120 195,180 225,270 150,210 75,270 105,180 30,120 120,120"
                  fill="#fbbf24"
                  opacity="0.7"
                />
              )}
            </svg>
          </div>

          {/* Symmetry line selection */}
          <div className="mb-12 text-center">
            <div className="text-green-400 font-bold mb-4">Select Lines of Symmetry:</div>
            <div className="grid grid-cols-2 gap-4">
              {["Vertical", "Horizontal", "Diagonal 1", "Diagonal 2"].map((label, idx) => (
                <button
                  key={idx}
                  onClick={() => toggleLine(idx)}
                  disabled={showSuccess || gameOver}
                  className={`px-4 py-3 rounded-lg font-bold border-2 transition-all ${
                    selectedLines[idx]
                      ? "bg-green-500 border-green-400 text-white"
                      : "bg-green-900 border-green-500 text-green-300 hover:bg-green-800"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Feedback */}
          {feedback && (
            <div className={`text-2xl font-bold mb-6 ${showSuccess ? "text-green-400" : "text-red-400"} animate-pulse`}>
              {feedback}
            </div>
          )}

          {/* Submit button */}
          <div className="flex gap-4">
            <button
              onClick={handleSubmit}
              disabled={gameOver || showSuccess}
              className="px-12 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 disabled:opacity-50 text-white font-bold text-xl rounded-lg border-2 border-cyan-400 shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/80 transition-all duration-200 transform hover:scale-105 active:scale-95"
            >
              CHECK
            </button>
            <button
              onClick={() => setSelectedLines([false, false, false, false])}
              className="px-8 py-4 bg-gray-600 hover:bg-gray-500 text-white font-bold rounded-lg border-2 border-gray-500 transition-all"
            >
              Clear
            </button>
          </div>

          <div className="mt-8 text-yellow-400 text-sm">High Score: {highScore}</div>
        </div>
      ) : (
        <div className="min-h-screen flex flex-col items-center justify-center">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-red-400 mb-4">SHIELDS DEPLETED!</h2>
            <p className="text-cyan-300 text-xl mb-8">Symmetry Challenge Complete</p>
            <p className="text-2xl font-bold text-yellow-400 mb-8">Final Score: {score}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-lg transition-colors"
            >
              Play Again
            </button>
          </div>
        </div>
      )}
    </GameShell>
  )
}
