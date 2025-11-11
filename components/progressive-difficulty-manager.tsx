"use client"

import { useState, useEffect } from "react"

interface ProgressiveDifficultyManagerProps {
  score: number
  level: number
  onDifficultyChange?: (difficulty: "easy" | "medium" | "hard" | "extreme") => void
}

export default function ProgressiveDifficultyManager({
  score,
  level,
  onDifficultyChange,
}: ProgressiveDifficultyManagerProps) {
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard" | "extreme">("easy")

  useEffect(() => {
    // Progressive difficulty based on level and score
    let newDifficulty: "easy" | "medium" | "hard" | "extreme"

    if (level <= 2) {
      newDifficulty = "easy"
    } else if (level <= 5) {
      newDifficulty = "medium"
    } else if (level <= 10) {
      newDifficulty = "hard"
    } else {
      newDifficulty = "extreme"
    }

    // Bonus difficulty increase if score is high
    if (score > 50 && newDifficulty === "easy") {
      newDifficulty = "medium"
    } else if (score > 80 && newDifficulty === "medium") {
      newDifficulty = "hard"
    } else if (score > 95 && newDifficulty === "hard") {
      newDifficulty = "extreme"
    }

    if (onDifficultyChange) {
      onDifficultyChange(newDifficulty)
    }
  }, [level, score, onDifficultyChange])

  const difficultyNames = {
    easy: "Easy",
    medium: "Medium",
    hard: "Hard",
    extreme: "Extreme",
  }

  const getDifficultyColor = () => {
    switch (difficulty) {
      case "easy":
        return "text-green-400"
      case "medium":
        return "text-cyan-400"
      case "hard":
        return "text-orange-400"
      case "extreme":
        return "text-red-400"
    }
  }

  return (
    <div className="text-center">
      <div className="text-sm text-gray-400">Current Difficulty</div>
      <div className={`text-xl font-bold ${getDifficultyColor()}`}>
        {difficultyNames[difficulty]} - Level {level}
      </div>
    </div>
  )
}