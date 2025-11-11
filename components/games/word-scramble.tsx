"use client"

import { useState } from "react"
import { playSoundEffect } from "@/lib/sound-effects"
import { createConfetti } from "@/lib/confetti"

interface WordScrambleProps {
  onComplete: () => void
}

export default function WordScramble({ onComplete }: WordScrambleProps) {
  const words = ["BUTTERFLY", "ELEPHANT", "SANDWICH", "CELEBRATE", "ADVENTURE"]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [userAnswer, setUserAnswer] = useState("")
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)

  const word = words[currentIndex]
  const scrambled = word
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("")

  const handleSubmit = () => {
    if (userAnswer.toUpperCase() === word) {
      playSoundEffect("success")
      setScore(score + 1)
    } else {
      playSoundEffect("click")
    }
    setAnswered(true)
  }

  const handleNext = () => {
    if (currentIndex < words.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setUserAnswer("")
      setAnswered(false)
    } else {
      playSoundEffect("win")
      createConfetti()
      setTimeout(onComplete, 1000)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-96 gap-8 animate-fade-in">
      <h2 className="text-3xl font-bold text-white">
        Unscramble the Word! {score}/{words.length}
      </h2>

      <div className="text-5xl font-bold text-yellow-400 tracking-widest animate-pulse">{scrambled}</div>

      <input
        type="text"
        value={userAnswer}
        onChange={(e) => setUserAnswer(e.target.value)}
        disabled={answered}
        placeholder="Type the word..."
        className="px-6 py-3 text-xl rounded-lg bg-white text-black font-bold text-center w-full max-w-xs"
        onKeyPress={(e) => e.key === "Enter" && !answered && handleSubmit()}
      />

      {answered && (
        <div
          className={`text-2xl font-bold animate-bounce ${userAnswer.toUpperCase() === word ? "text-green-400" : "text-red-400"}`}
        >
          {userAnswer.toUpperCase() === word ? "✓ Correct!" : `✗ The answer was: ${word}`}
        </div>
      )}

      {!answered ? (
        <button
          onClick={handleSubmit}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full transition-all transform hover:scale-105"
        >
          Check Answer
        </button>
      ) : (
        <button
          onClick={handleNext}
          className="px-8 py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-full transition-all transform hover:scale-105"
        >
          {currentIndex === words.length - 1 ? "Finish! 🎉" : "Next →"}
        </button>
      )}
    </div>
  )
}
