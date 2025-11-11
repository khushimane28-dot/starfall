"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { GameShell } from "@/components/game-shell"
import { HUDPanels } from "@/components/hud-panels"
import { gameAudio } from "@/lib/game-audio"
import { generateFraction, fractionToDecimal, isAnswerCorrect, saveGameScore, getGameHighScore } from "@/lib/game-utils"

export default function SaturnStation() {
  const [shieldPower, setShieldPower] = useState(100)
  const [batteryPower, setBatteryPower] = useState(100)
  const [score, setScore] = useState(0)
  const [level, setLevel] = useState(1)
  const [gameOver, setGameOver] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [sliderValue, setSliderValue] = useState(0.5)
  const [currentFraction, setCurrentFraction] = useState(generateFraction())
  const [targetDecimal, setTargetDecimal] = useState(0)
  const [feedback, setFeedback] = useState("")
  const [highScore, setHighScore] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const target = fractionToDecimal(currentFraction.numerator, currentFraction.denominator)
    setTargetDecimal(target)
    setHighScore(getGameHighScore("saturn-station"))
    gameAudio.speak("Drag the slider to match the fraction to its decimal value. Let's power up our shields!")
  }, [])

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseFloat(e.currentTarget.value)
    setSliderValue(Math.round(value * 100) / 100)
  }

  const handleSubmit = () => {
    gameAudio.playClick()

    if (isAnswerCorrect(sliderValue, targetDecimal, 0.05)) {
      gameAudio.playSuccess()
      gameAudio.speak("Nice job!")
      setShowSuccess(true)
      setFeedback("Correct!")

      const newScore = score + 100
      const newBattery = Math.min(100, batteryPower + 10)
      setScore(newScore)
      setBatteryPower(newBattery)

      setTimeout(() => {
        setShowSuccess(false)
        const newFraction = generateFraction()
        setCurrentFraction(newFraction)
        setTargetDecimal(fractionToDecimal(newFraction.numerator, newFraction.denominator))
        setSliderValue(0.5)

        if (newScore % 300 === 0) {
          setLevel(level + 1)
          gameAudio.speak("Level up!")
        }
      }, 1500)
    } else {
      gameAudio.playFailure()
      gameAudio.speak("Try again!")
      setFeedback("Try again!")

      const newShield = Math.max(0, shieldPower - 15)
      setShieldPower(newShield)

      if (newShield === 0) {
        setGameOver(true)
        saveGameScore("saturn-station", score)
        gameAudio.speak("Game over. Recharge your shields!")
      }
    }
  }

  if (!mounted) return null

  return (
    <GameShell title="Saturn Station" description="Drag the slider to convert the fraction to a decimal!">
      <HUDPanels shieldPower={shieldPower} batteryPower={batteryPower} score={score} level={level} />

      {!gameOver ? (
        <div className="min-h-screen flex flex-col items-center justify-center relative">
          {/* Main game area */}
          <div className="max-w-2xl w-full px-4">
            {/* Fraction display */}
            <div className="mb-12 text-center animate-fade-in">
              <div className="border-4 border-red-500 rounded-lg p-8 bg-black/60 backdrop-blur-sm inline-block min-w-64">
                <div className="text-red-400 text-sm font-bold mb-2">CONVERT TO DECIMAL:</div>
                <div className="text-6xl font-bold text-red-400">
                  {currentFraction.numerator}/{currentFraction.denominator}
                </div>
              </div>
            </div>

            {/* Central control */}
            <div className="mb-12 text-center">
              <div className="border-4 border-cyan-400 rounded-lg p-8 bg-black/60 backdrop-blur-sm">
                <div className="text-cyan-400 text-sm font-bold mb-4">YOUR DECIMAL VALUE:</div>
                <div className="text-5xl font-bold text-cyan-300 mb-6">{sliderValue.toFixed(2)}</div>

                {/* Slider */}
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={sliderValue}
                  onChange={handleSliderChange}
                  className="w-full h-3 bg-cyan-900 rounded-lg appearance-none cursor-pointer slider"
                  disabled={gameOver}
                />
                <div className="flex justify-between text-cyan-300 text-xs mt-2">
                  <span>0</span>
                  <span>0.5</span>
                  <span>1</span>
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

            {/* Submit button */}
            <div className="text-center mb-8">
              <button
                onClick={handleSubmit}
                disabled={gameOver || showSuccess}
                className="px-12 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 disabled:opacity-50 text-white font-bold text-xl rounded-lg border-2 border-cyan-400 shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/80 transition-all duration-200 transform hover:scale-105 active:scale-95"
              >
                SUBMIT
              </button>
            </div>

            {/* Target decimal hint */}
            <div className="text-center">
              <div className="text-cyan-300 text-sm opacity-60">Target: {targetDecimal.toFixed(2)}</div>
              <div className="text-yellow-400 text-xs mt-2">High Score: {highScore}</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="min-h-screen flex flex-col items-center justify-center">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-red-400 mb-4">SHIELDS DEPLETED!</h2>
            <p className="text-cyan-300 text-xl mb-8">Game Over — Recharge Your Shields!</p>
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

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, #00d9ff, #0099ff);
          cursor: pointer;
          box-shadow: 0 0 10px rgba(0, 217, 255, 0.8);
          border: 2px solid #00d9ff;
        }
        .slider::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, #00d9ff, #0099ff);
          cursor: pointer;
          box-shadow: 0 0 10px rgba(0, 217, 255, 0.8);
          border: 2px solid #00d9ff;
        }
      `}</style>
    </GameShell>
  )
}
