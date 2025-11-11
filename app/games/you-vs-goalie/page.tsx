"use client"

import { useState, useEffect } from "react"
import { GameShell } from "@/components/game-shell"
import { HUDPanels } from "@/components/hud-panels"
import { gameAudio } from "@/lib/game-audio"
import { generateRandomNumber, saveGameScore, getGameHighScore } from "@/lib/game-utils"

export default function YouVsGoalie() {
  const [shieldPower, setShieldPower] = useState(100)
  const [batteryPower, setBatteryPower] = useState(100)
  const [score, setScore] = useState(0)
  const [level, setLevel] = useState(1)
  const [gameOver, setGameOver] = useState(false)
  const [roundsPlayed, setRoundsPlayed] = useState(0)
  const [goalsScored, setGoalsScored] = useState(0)
  const [feedback, setFeedback] = useState("")
  const [ballPosition, setBallPosition] = useState(50)
  const [goaliePosition, setGoaliePosition] = useState(50)
  const [isShootingRound, setIsShootingRound] = useState(true)
  const [isPending, setIsPending] = useState(false)
  const [highScore, setHighScore] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setHighScore(getGameHighScore("you-vs-goalie"))
    gameAudio.speak("Shoot the ball or guard the goal!")
  }, [])

  const playRound = () => {
    if (isPending || gameOver) return

    setIsPending(true)
    gameAudio.playClick()

    const newBallPos = generateRandomNumber(20, 80)
    const newGoaliePos = generateRandomNumber(20, 80)
    setBallPosition(newBallPos)
    setGoaliePosition(newGoaliePos)

    setTimeout(() => {
      const distance = Math.abs(newBallPos - newGoaliePos)
      const isGoal = distance > 15

      if (isShootingRound) {
        if (isGoal) {
          gameAudio.playSuccess()
          gameAudio.speak("Goal!")
          setGoalsScored(goalsScored + 1)
          setFeedback("GOAL!")
          const newScore = score + 50
          setScore(newScore)
          setBatteryPower(Math.min(100, batteryPower + 5))

          if (newScore % 250 === 0) {
            setLevel(level + 1)
          }
        } else {
          gameAudio.playFailure()
          gameAudio.speak("Saved!")
          setFeedback("Saved by goalie!")
          const newShield = Math.max(0, shieldPower - 10)
          setShieldPower(newShield)

          if (newShield === 0) {
            setGameOver(true)
            saveGameScore("you-vs-goalie", score)
            return
          }
        }
      }

      setRoundsPlayed(roundsPlayed + 1)
      setIsShootingRound(!isShootingRound)
      setIsPending(false)
    }, 1000)
  }

  if (!mounted) return null

  return (
    <GameShell title="You vs Goalie" description="Score goals and save shots!">
      <HUDPanels shieldPower={shieldPower} batteryPower={batteryPower} score={score} level={level} />

      {!gameOver ? (
        <div className="min-h-screen flex flex-col items-center justify-center relative p-4">
          {/* Match info */}
          <div className="mb-12 flex gap-8">
            <div className="border-2 border-cyan-400 rounded-lg p-4 bg-black/60 backdrop-blur-sm">
              <div className="text-cyan-400 text-xs font-bold">GOALS</div>
              <div className="text-3xl font-bold text-cyan-300">{goalsScored}</div>
            </div>
            <div className="border-2 border-purple-400 rounded-lg p-4 bg-black/60 backdrop-blur-sm">
              <div className="text-purple-400 text-xs font-bold">ROUNDS</div>
              <div className="text-3xl font-bold text-purple-300">{roundsPlayed}</div>
            </div>
          </div>

          {/* Soccer field */}
          <div className="relative w-full max-w-2xl h-96 border-4 border-green-500 rounded-lg bg-gradient-to-b from-green-900 to-green-950 mb-12 overflow-hidden">
            {/* Field markings */}
            <div className="absolute top-1/2 left-1/2 w-1 h-full bg-white opacity-30 -translate-x-1/2" />
            <div className="absolute top-1/2 left-1/2 w-32 h-32 border border-white opacity-30 rounded-full -translate-x-1/2 -translate-y-1/2" />

            {/* Goal lines */}
            <div className="absolute left-0 top-0 w-2 h-full bg-gradient-to-b from-red-500/30 to-transparent" />
            <div className="absolute right-0 top-0 w-2 h-full bg-gradient-to-b from-blue-500/30 to-transparent" />

            {/* Ball */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-2 border-yellow-300 transition-all duration-500"
              style={{ left: `${ballPosition}%`, transform: "translateY(-50%)" }}
            >
              <div className="absolute inset-0.5 rounded-full bg-white opacity-60 animate-pulse" />
            </div>

            {/* Goalie */}
            <div
              className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-r from-blue-600 to-blue-500 flex items-center justify-center text-2xl transition-all duration-500"
              style={{ top: `${goaliePosition}%`, transform: "translateY(-50%)" }}
            >
              🥅
            </div>

            {/* Score display */}
            <div className="absolute top-4 left-4 text-white font-bold">Score: {score}</div>
          </div>

          {/* Feedback */}
          {feedback && (
            <div
              className={`text-2xl font-bold mb-6 ${feedback === "GOAL!" ? "text-green-400" : "text-yellow-400"} animate-pulse`}
            >
              {feedback}
            </div>
          )}

          {/* Action button */}
          <div className="text-center">
            <div className="text-lg font-bold text-cyan-400 mb-4">
              {isShootingRound ? "Your Turn to Shoot!" : "You're the Goalie!"}
            </div>
            <button
              onClick={playRound}
              disabled={isPending || gameOver}
              className="px-12 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 disabled:opacity-50 text-white font-bold text-xl rounded-lg border-2 border-cyan-400 shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/80 transition-all duration-200 transform hover:scale-105 active:scale-95"
            >
              {isShootingRound ? "SHOOT" : "DEFEND"}
            </button>
          </div>

          <div className="mt-8 text-yellow-400 text-sm">High Score: {highScore}</div>
        </div>
      ) : (
        <div className="min-h-screen flex flex-col items-center justify-center">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-red-400 mb-4">MATCH OVER!</h2>
            <p className="text-cyan-300 text-xl mb-8">Final Score: {score}</p>
            <p className="text-2xl font-bold text-yellow-400 mb-8">Goals Scored: {goalsScored}</p>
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
