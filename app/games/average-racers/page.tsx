"use client"

import { useState, useEffect } from "react"
import { GameShell } from "@/components/game-shell"
import { HUDPanels } from "@/components/hud-panels"
import { gameAudio } from "@/lib/game-audio"
import { generateRandomNumber, saveGameScore, getGameHighScore } from "@/lib/game-utils"

interface RaceQuestion {
  numbers: number[]
  correct: number
}

export default function AverageRacers() {
  const [shieldPower, setShieldPower] = useState(100)
  const [batteryPower, setBatteryPower] = useState(100)
  const [score, setScore] = useState(0)
  const [level, setLevel] = useState(1)
  const [gameOver, setGameOver] = useState(false)
  const [timeLeft, setTimeLeft] = useState(30)
  const [question, setQuestion] = useState<RaceQuestion | null>(null)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [feedback, setFeedback] = useState("")
  const [racePosition, setRacePosition] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setHighScore(getGameHighScore("average-racers"))
    generateQuestion()
    gameAudio.speak("Calculate the average of the numbers and race forward!")
  }, [])

  useEffect(() => {
    if (!gameOver && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && !gameOver) {
      setGameOver(true)
      saveGameScore("average-racers", score)
      gameAudio.speak("Time is up!")
    }
  }, [timeLeft, gameOver])

  const generateQuestion = () => {
    const count = generateRandomNumber(2, 4)
    const numbers = Array.from({ length: count }, () => generateRandomNumber(1, 20))
    const correct = Math.round(numbers.reduce((a, b) => a + b) / count)

    const options = new Set<number>([correct])
    while (options.size < 4) {
      options.add(correct + generateRandomNumber(-5, 5))
    }

    setQuestion({
      numbers,
      correct,
    })
    setFeedback("")
    setSelectedAnswer(null)
  }

  const handleAnswer = (answer: number) => {
    if (!question) return

    gameAudio.playClick()
    setSelectedAnswer(answer)

    if (answer === question.correct) {
      gameAudio.playSuccess()
      gameAudio.speak("Correct!")
      setFeedback("Correct! Racing forward!")

      const newPosition = Math.min(100, racePosition + 20)
      setRacePosition(newPosition)
      const newScore = score + 50
      setScore(newScore)
      setBatteryPower(Math.min(100, batteryPower + 5))

      if (newScore % 200 === 0) {
        setLevel(level + 1)
        gameAudio.speak("Level up!")
      }

      setTimeout(() => {
        generateQuestion()
      }, 1000)
    } else {
      gameAudio.playFailure()
      gameAudio.speak("Try again!")
      setFeedback("Wrong! Slow down!")

      const newShield = Math.max(0, shieldPower - 20)
      setShieldPower(newShield)

      if (newShield === 0) {
        setGameOver(true)
        saveGameScore("average-racers", score)
        gameAudio.speak("Game over!")
      }
    }
  }

  if (!mounted || !question) return null

  const options = [
    question.correct,
    question.correct + generateRandomNumber(-5, 5),
    question.correct + generateRandomNumber(-5, 5),
    question.correct + generateRandomNumber(-5, 5),
  ].sort(() => Math.random() - 0.5)

  return (
    <GameShell title="Average Racers" description="Calculate the average and race to the finish!">
      <HUDPanels shieldPower={shieldPower} batteryPower={batteryPower} score={score} level={level} />

      {!gameOver ? (
        <div className="min-h-screen flex flex-col items-center justify-center relative p-4">
          {/* Timer */}
          <div className="fixed top-32 right-8 z-20">
            <div className="border-2 border-purple-500 rounded-lg p-4 bg-black/80 backdrop-blur-sm w-24 text-center">
              <div className="text-purple-400 text-xs font-bold mb-1">TIME</div>
              <div className={`text-3xl font-bold ${timeLeft < 10 ? "text-red-400" : "text-purple-300"}`}>
                {timeLeft}
              </div>
            </div>
          </div>

          {/* Race Track */}
          <div className="w-full max-w-2xl mb-12">
            <div className="border-2 border-cyan-500 rounded-lg p-6 bg-black/60 backdrop-blur-sm">
              <div className="text-cyan-400 text-sm font-bold mb-4">RACE PROGRESS</div>
              <div className="h-12 bg-black border border-cyan-500/50 rounded relative overflow-hidden">
                <div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500 flex items-center justify-end pr-2"
                  style={{ width: `${racePosition}%` }}
                >
                  {racePosition > 0 && <div className="text-2xl">🚀</div>}
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">{racePosition}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Question */}
          <div className="w-full max-w-2xl mb-12 text-center">
            <div className="border-4 border-yellow-400 rounded-lg p-8 bg-black/60 backdrop-blur-sm mb-6">
              <div className="text-yellow-400 text-sm font-bold mb-4">FIND THE AVERAGE:</div>
              <div className="text-5xl font-bold text-yellow-300">{question.numbers.join(", ")}</div>
            </div>

            {feedback && (
              <div
                className={`text-2xl font-bold mb-4 ${feedback.includes("Correct") ? "text-green-400" : "text-red-400"}`}
              >
                {feedback}
              </div>
            )}
          </div>

          {/* Answer Options */}
          <div className="w-full max-w-2xl grid grid-cols-2 gap-4 mb-8">
            {options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option)}
                disabled={selectedAnswer !== null}
                className={`p-6 rounded-lg font-bold text-xl border-2 transition-all duration-200 ${
                  selectedAnswer === option
                    ? option === question.correct
                      ? "bg-green-500 border-green-400 text-white"
                      : "bg-red-500 border-red-400 text-white"
                    : "bg-purple-600 border-purple-400 text-white hover:bg-purple-500"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="min-h-screen flex flex-col items-center justify-center">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-red-400 mb-4">TIME UP!</h2>
            <p className="text-cyan-300 text-xl mb-8">Race Complete</p>
            <p className="text-2xl font-bold text-yellow-400 mb-8">Final Score: {score}</p>
            <p className="text-yellow-400 mb-8">High Score: {highScore}</p>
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
