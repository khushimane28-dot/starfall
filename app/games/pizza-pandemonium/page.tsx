"use client"

import { useState, useEffect } from "react"
import { GameShell } from "@/components/game-shell"
import { HUDPanels } from "@/components/hud-panels"
import { gameAudio } from "@/lib/game-audio"
import { generateFraction, saveGameScore, getGameHighScore } from "@/lib/game-utils"
import type { PizzaProblem } from "./types" // Assuming PizzaProblem is declared in a separate file

export default function PizzaPandemonium() {
  const [shieldPower, setShieldPower] = useState(100)
  const [batteryPower, setBatteryPower] = useState(100)
  const [score, setScore] = useState(0)
  const [level, setLevel] = useState(1)
  const [gameOver, setGameOver] = useState(false)
  const [problem, setProblem] = useState<PizzaProblem | null>(null)
  const [selectedSlices, setSelectedSlices] = useState<boolean[]>([])
  const [feedback, setFeedback] = useState("")
  const [showSuccess, setShowSuccess] = useState(false)
  const [highScore, setHighScore] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setHighScore(getGameHighScore("pizza-pandemonium"))
    generateProblem()
    gameAudio.speak("Click the pizza slices to match the fraction!")
  }, [])

  const generateProblem = () => {
    const fraction = generateFraction()
    const totalSlices = 8
    const targetSlices = Math.round((fraction.numerator / fraction.denominator) * totalSlices)

    setProblem({ fraction, targetSlices })
    setSelectedSlices(Array(totalSlices).fill(false))
    setFeedback("")
  }

  const toggleSlice = (index: number) => {
    if (showSuccess || gameOver) return

    gameAudio.playClick()
    const newSelected = [...selectedSlices]
    newSelected[index] = !newSelected[index]
    setSelectedSlices(newSelected)
  }

  const handleSubmit = () => {
    if (!problem) return

    gameAudio.playClick()
    const selectedCount = selectedSlices.filter((s) => s).length

    if (selectedCount === problem.targetSlices) {
      gameAudio.playSuccess()
      gameAudio.speak("Perfect slicing!")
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
        generateProblem()
      }, 1500)
    } else {
      gameAudio.playFailure()
      gameAudio.speak("Try again!")
      setFeedback(`Need ${problem.targetSlices} slices, got ${selectedCount}!`)

      const newShield = Math.max(0, shieldPower - 15)
      setShieldPower(newShield)

      if (newShield === 0) {
        setGameOver(true)
        saveGameScore("pizza-pandemonium", score)
        gameAudio.speak("Game over!")
      }
    }
  }

  if (!mounted || !problem) return null

  const selectedCount = selectedSlices.filter((s) => s).length

  return (
    <GameShell title="Pizza Pandemonium" description="Click slices to match the fraction!">
      <HUDPanels shieldPower={shieldPower} batteryPower={batteryPower} score={score} level={level} />

      {!gameOver ? (
        <div className="min-h-screen flex flex-col items-center justify-center relative p-4">
          {/* Problem display */}
          <div className="mb-12 text-center animate-fade-in">
            <div className="border-4 border-orange-500 rounded-lg p-8 bg-black/60 backdrop-blur-sm inline-block">
              <div className="text-orange-400 text-sm font-bold mb-2">SELECT THE FRACTION:</div>
              <div className="text-6xl font-bold text-orange-400">
                {problem.fraction.numerator}/{problem.fraction.denominator}
              </div>
              <div className="text-sm text-orange-300 mt-3">
                Select {problem.targetSlices} slice{problem.targetSlices !== 1 ? "s" : ""}
              </div>
            </div>
          </div>

          {/* Pizza display */}
          <div className="mb-12">
            <div className="w-80 h-80 relative">
              {/* Pizza slices */}
              {selectedSlices.map((isSelected, index) => {
                const angle = (360 / selectedSlices.length) * index
                const nextAngle = (360 / selectedSlices.length) * (index + 1)
                const sliceColor = isSelected ? "from-red-500 to-orange-600" : "from-orange-400 to-yellow-400"

                return (
                  <button
                    key={index}
                    onClick={() => toggleSlice(index)}
                    disabled={showSuccess || gameOver}
                    className={`absolute top-1/2 left-1/2 w-40 h-40 cursor-pointer transition-all duration-200 hover:scale-110 ${isSelected ? "ring-4 ring-red-400" : ""}`}
                    style={{
                      transformOrigin: "140px 140px",
                      transform: `rotate(${angle}deg)`,
                      clipPath: `polygon(50% 50%, 50% 0%, ${50 + 50 * Math.sin(((nextAngle - 90) * Math.PI) / 180)}% ${50 - 50 * Math.cos(((nextAngle - 90) * Math.PI) / 180)}%)`,
                    }}
                  >
                    <div
                      className={`w-full h-full bg-gradient-to-br ${sliceColor} rounded-full flex items-center justify-center font-bold text-white opacity-90 hover:opacity-100`}
                      style={{
                        clipPath: `polygon(50% 50%, 50% 0%, ${50 + 50 * Math.sin(((nextAngle - 90) * Math.PI) / 180)}% ${50 - 50 * Math.cos(((nextAngle - 90) * Math.PI) / 180)}%)`,
                      }}
                    >
                      <span style={{ transform: `rotate(${angle + (nextAngle - angle) / 2}deg) translateY(-40px)` }}>
                        🍕
                      </span>
                    </div>
                  </button>
                )
              })}

              {/* Center circle for visual appeal */}
              <div className="absolute top-1/2 left-1/2 w-16 h-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-yellow-300 to-orange-400 border-4 border-orange-600 flex items-center justify-center text-2xl">
                ✨
              </div>
            </div>
          </div>

          {/* Feedback */}
          {feedback && (
            <div className="text-center mb-6">
              <div className={`text-2xl font-bold ${showSuccess ? "text-green-400" : "text-red-400"} animate-pulse`}>
                {feedback}
              </div>
            </div>
          )}

          {/* Counter and submit */}
          <div className="text-center mb-8">
            <div className="border-2 border-cyan-400 rounded-lg p-4 bg-black/60 backdrop-blur-sm inline-block mb-4">
              <div className="text-cyan-400 text-sm font-bold mb-1">SELECTED SLICES</div>
              <div className="text-3xl font-bold text-cyan-300">
                {selectedCount}/{problem.targetSlices}
              </div>
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={handleSubmit}
                disabled={gameOver || showSuccess}
                className="px-12 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 disabled:opacity-50 text-white font-bold text-xl rounded-lg border-2 border-cyan-400 shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/80 transition-all duration-200 transform hover:scale-105 active:scale-95"
              >
                CHECK
              </button>
              <button
                onClick={() => {
                  setSelectedSlices(Array(selectedSlices.length).fill(false))
                  setFeedback("")
                }}
                className="px-8 py-4 bg-gray-600 hover:bg-gray-500 text-white font-bold rounded-lg border-2 border-gray-500 transition-all duration-200"
              >
                Clear
              </button>
            </div>
          </div>

          <div className="text-yellow-400 text-sm">High Score: {highScore}</div>
        </div>
      ) : (
        <div className="min-h-screen flex flex-col items-center justify-center">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-red-400 mb-4">SHIELDS DEPLETED!</h2>
            <p className="text-cyan-300 text-xl mb-8">Pizza Time is Over</p>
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
