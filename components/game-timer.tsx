"use client"

import { useState, useEffect } from "react"

interface GameTimerProps {
  initialTime?: number
  onTimeUp?: () => void
  isPaused?: boolean
  difficulty?: "easy" | "medium" | "hard" | "extreme"
}

export default function GameTimer({
  initialTime = 60,
  onTimeUp,
  isPaused = false,
  difficulty = "medium",
}: GameTimerProps) {
  const [timeLeft, setTimeLeft] = useState(initialTime)
  const [isWarning, setIsWarning] = useState(false)
  const [isCritical, setIsCritical] = useState(false)

  const difficultyMultiplier = {
    easy: 1.5,
    medium: 1.0,
    hard: 0.7,
    extreme: 0.4,
  }

  const adjustedTime = initialTime * difficultyMultiplier[difficulty]

  useEffect(() => {
    setTimeLeft(adjustedTime)
  }, [difficulty, adjustedTime])

  useEffect(() => {
    if (isPaused || timeLeft <= 0) return

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        const newTime = prev - 1
        if (newTime <= 0) {
          if (onTimeUp) onTimeUp()
          return 0
        }
        return newTime
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isPaused, onTimeUp])

  useEffect(() => {
    const warningThreshold = adjustedTime * 0.25
    const criticalThreshold = adjustedTime * 0.1

    if (timeLeft <= criticalThreshold) {
      setIsCritical(true)
      setIsWarning(true)
    } else if (timeLeft <= warningThreshold) {
      setIsWarning(true)
      setIsCritical(false)
    } else {
      setIsWarning(false)
      setIsCritical(false)
    }
  }, [timeLeft, adjustedTime])

  const percentage = (timeLeft / adjustedTime) * 100
  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const getTimerColor = () => {
    if (isCritical) return "from-red-600 to-red-500"
    if (isWarning) return "from-orange-600 to-orange-500"
    return "from-cyan-600 to-blue-500"
  }

  const getTextColor = () => {
    if (isCritical) return "text-red-400"
    if (isWarning) return "text-orange-400"
    return "text-cyan-400"
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Timer Display */}
      <div
        className={`relative w-32 h-32 rounded-full flex items-center justify-center border-4 ${
          isCritical ? "border-red-500 animate-pulse" : isWarning ? "border-orange-500" : "border-cyan-500"
        } shadow-lg ${isCritical ? "shadow-red-500/50" : isWarning ? "shadow-orange-500/50" : "shadow-cyan-500/50"}`}
      >
        {/* Background */}
        <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${getTimerColor()} opacity-20`} />

        {/* Circular Progress */}
        <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 140 140">
          <circle cx="70" cy="70" r="60" fill="none" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="8" />
          <circle
            cx="70"
            cy="70"
            r="60"
            fill="none"
            stroke="url(#timerGradient)"
            strokeWidth="8"
            strokeDasharray={`${2 * Math.PI * 60}`}
            strokeDashoffset={`${2 * Math.PI * 60 * (1 - percentage / 100)}`}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
          <defs>
            <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isCritical ? "#dc2626" : isWarning ? "#ea580c" : "#06b6d4"} />
              <stop offset="100%" stopColor={isCritical ? "#991b1b" : isWarning ? "#92400e" : "#0e7490"} />
            </linearGradient>
          </defs>
        </svg>

        {/* Time Text */}
        <div className={`relative text-center ${isCritical ? "animate-pulse" : ""}`}>
          <div className={`text-3xl font-bold ${getTextColor()}`}>
            {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
          </div>
          <div className="text-xs text-gray-400 uppercase tracking-wider">Time</div>
        </div>
      </div>

      {/* Difficulty Level Indicator */}
      <div className="flex gap-2 items-center justify-center">
        <span className="text-xs text-gray-400 uppercase">Difficulty:</span>
        <div className="flex gap-1">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full transition-all ${
                i <
                {
                  easy: 1,
                  medium: 2,
                  hard: 3,
                  extreme: 4,
                }[difficulty]
                  ? isCritical
                    ? "bg-red-500 shadow-lg shadow-red-500/50"
                    : isWarning
                      ? "bg-orange-500 shadow-lg shadow-orange-500/50"
                      : "bg-cyan-500 shadow-lg shadow-cyan-500/50"
                  : "bg-gray-700"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Status Text */}
      {isPaused && <div className="text-sm text-yellow-400 font-semibold animate-pulse">PAUSED</div>}
      {isCritical && <div className="text-sm text-red-400 font-semibold animate-pulse">TIME CRITICAL!</div>}

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  )
}
