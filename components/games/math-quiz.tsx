"use client"

import { useState } from "react"
import { playSoundEffect } from "@/lib/sound-effects"
import { createConfetti } from "@/lib/confetti"

interface MathQuizProps {
  onComplete: () => void
}

export default function MathQuiz({ onComplete }: MathQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)

  const questions = [
    { question: "What is 5 + 3?", options: [6, 8, 10, 7], correct: 1 },
    { question: "What is 12 ÷ 4?", options: [2, 3, 4, 6], correct: 1 },
    { question: "What is 7 × 6?", options: [42, 40, 45, 48], correct: 0 },
    { question: "What is 20 - 8?", options: [10, 12, 14, 16], correct: 1 },
    { question: "What is 9 + 9?", options: [18, 16, 20, 22], correct: 0 },
  ]

  const handleAnswer = (index: number) => {
    if (index === questions[currentQuestion].correct) {
      playSoundEffect("success")
      setScore(score + 1)
    } else {
      playSoundEffect("click")
    }
    setAnswered(true)
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setAnswered(false)
    } else {
      playSoundEffect("win")
      createConfetti()
      setTimeout(onComplete, 1000)
    }
  }

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="flex flex-col items-center justify-center min-h-96 gap-8">
      {/* Progress Bar */}
      <div className="w-full bg-gray-800 rounded-full h-4">
        <div
          className="bg-gradient-to-r from-purple-500 to-blue-500 h-4 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Question */}
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">{question.question}</h2>

        {/* Answer Options */}
        <div className="grid grid-cols-2 gap-4 max-w-md">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => !answered && handleAnswer(index)}
              disabled={answered}
              className={`p-4 text-xl font-bold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                answered
                  ? index === question.correct
                    ? "bg-green-500 text-white scale-105"
                    : "bg-red-500 text-white"
                  : "bg-purple-600 hover:bg-purple-500 text-white"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Score Display */}
      <div className="text-white text-center">
        <p className="text-2xl font-bold">
          Score: {score}/{questions.length}
        </p>
      </div>

      {/* Next Button */}
      {answered && (
        <button
          onClick={handleNext}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full transition-all transform hover:scale-105"
        >
          {currentQuestion === questions.length - 1 ? "Finish! 🎉" : "Next →"}
        </button>
      )}
    </div>
  )
}
