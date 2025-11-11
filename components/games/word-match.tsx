"use client"

import { useState } from "react"

interface WordMatchProps {
  onComplete: () => void
}

export default function WordMatch({ onComplete }: WordMatchProps) {
  const words = [
    { id: 1, word: "CAT", match: "GATO" },
    { id: 2, word: "DOG", match: "PERRO" },
    { id: 3, word: "HOUSE", match: "CASA" },
    { id: 4, word: "TREE", match: "ÁRBOL" },
  ]

  const [pairs, setPairs] = useState<number[]>([])
  const [matched, setMatched] = useState<number[]>([])
  const [score, setScore] = useState(0)

  const shuffled = [...words, ...words].sort(() => Math.random() - 0.5)

  const handleClick = (index: number) => {
    if (pairs.length < 2 && !pairs.includes(index) && !matched.includes(Math.floor(index / 2))) {
      setPairs([...pairs, index])

      if (pairs.length === 1) {
        if (shuffled[pairs[0]].id === shuffled[index].id) {
          setMatched([...matched, shuffled[pairs[0]].id])
          setScore(score + 1)
          setTimeout(() => setPairs([]), 500)
        } else {
          setTimeout(() => setPairs([]), 800)
        }
      }
    }
  }

  if (matched.length === words.length) {
    return (
      <div className="text-center py-20">
        <h2 className="text-4xl font-bold text-white mb-6">You Won! 🎉</h2>
        <button
          onClick={onComplete}
          className="px-8 py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-full transition-all"
        >
          Continue
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center gap-8">
      <h2 className="text-3xl font-bold text-white">
        Match the Words! {score}/{words.length}
      </h2>

      <div className="grid grid-cols-4 gap-4">
        {shuffled.map((card, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            disabled={matched.includes(card.id)}
            className={`w-20 h-20 md:w-24 md:h-24 rounded-lg font-bold text-center flex items-center justify-center transition-all duration-200 ${
              matched.includes(card.id)
                ? "bg-green-500 text-white"
                : pairs.includes(index)
                  ? "bg-purple-600 text-white"
                  : "bg-blue-600 hover:bg-blue-500 text-white hover:scale-105"
            }`}
          >
            <span className="text-xs md:text-sm">{card.word}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
