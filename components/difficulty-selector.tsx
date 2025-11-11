"use client"

import { useState } from "react"

interface DifficultySelectorProps {
  onSelect: (difficulty: "easy" | "medium" | "hard" | "extreme") => void
  disabled?: boolean
}

export default function DifficultySelector({ onSelect, disabled = false }: DifficultySelectorProps) {
  const [selected, setSelected] = useState<"easy" | "medium" | "hard" | "extreme">("medium")

  const difficulties = [
    {
      id: "easy",
      label: "Easy",
      description: "50% extra time",
      color: "from-green-600 to-emerald-500",
      border: "border-green-400",
    },
    {
      id: "medium",
      label: "Medium",
      description: "Standard time",
      color: "from-blue-600 to-cyan-500",
      border: "border-cyan-400",
    },
    {
      id: "hard",
      label: "Hard",
      description: "30% less time",
      color: "from-orange-600 to-orange-500",
      border: "border-orange-400",
    },
    {
      id: "extreme",
      label: "Extreme",
      description: "60% less time",
      color: "from-red-600 to-pink-500",
      border: "border-red-400",
    },
  ]

  const handleSelect = (difficulty: "easy" | "medium" | "hard" | "extreme") => {
    setSelected(difficulty)
    onSelect(difficulty)
  }

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-black/80 border-2 border-cyan-500/30 rounded-lg backdrop-blur-sm">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Select Difficulty</h2>
        <p className="text-cyan-300 text-sm">Choose your challenge level</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl">
        {difficulties.map((diff) => (
          <button
            key={diff.id}
            onClick={() => handleSelect(diff.id as "easy" | "medium" | "hard" | "extreme")}
            disabled={disabled}
            className={`relative p-4 rounded-lg border-2 transition-all transform hover:scale-105 ${
              selected === diff.id
                ? `${diff.color} bg-gradient-to-br text-white shadow-lg shadow-${diff.id === "easy" ? "green" : diff.id === "medium" ? "cyan" : diff.id === "hard" ? "orange" : "red"}-500/50 scale-105`
                : `${diff.border} border-2 bg-black/60 text-gray-300 hover:text-white`
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <div className="flex flex-col gap-1 text-center">
              <div className="font-bold text-lg">{diff.label}</div>
              <div className="text-xs opacity-80">{diff.description}</div>
            </div>
            {selected === diff.id && <div className="absolute top-2 right-2 text-lg">✓</div>}
          </button>
        ))}
      </div>

      <div className="text-xs text-gray-400 text-center max-w-md">
        Harder difficulties give you less time to complete tasks, but will earn higher scores and achievements!
      </div>
    </div>
  )
}