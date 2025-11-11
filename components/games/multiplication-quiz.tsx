"use client"

import { useState } from "react"

interface MultiplicationQuizProps {
  onComplete: () => void
}

export default function MultiplicationQuiz({ onComplete }: MultiplicationQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [userAnswer, setUserAnswer] = useState("")

  const generateQuestion = () => {
    const num1 = Math.floor(Math.random() * 12) + 1
    const num2 = Math.floor(Math.random() * 12) + 1
    return { num1, num2, correct: num1 * num2 }
  }

  const [questions] = useState(Array.from({ length: 5 }, generateQuestion))
  const question = questions[currentQuestion]

  const handleSubmit = () => {
    if (Number.parseInt(userAnswer) === question.correct) {
      setScore(score + 1)
    }
    setAnswered(true)
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setUserAnswer("")
      setAnswered(false)
    } else {
      onComplete()
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-96 gap-8">
      <h2 className="text-3xl font-bold text-white">
        Multiplication Master! {score}/{questions.length}
      </h2>

      <div className="text-6xl font-bold text-purple-400">
        {question.num1} × {question.num2}
      </div>

      <input
        type="number"
        value={userAnswer}
        onChange={(e) => setUserAnswer(e.target.value)}
        disabled={answered}
        placeholder="Type your answer..."
        className="px-6 py-3 text-3xl rounded-lg bg-white text-black font-bold text-center w-32"
        onKeyPress={(e) => e.key === "Enter" && !answered && handleSubmit()}
        autoFocus
      />

      {answered && (
        <div
          className={`text-2xl font-bold ${Number.parseInt(userAnswer) === question.correct ? "text-green-400" : "text-red-400"}`}
        >
          {Number.parseInt(userAnswer) === question.correct ? "✓ Correct!" : `✗ Wrong! Answer: ${question.correct}`}
        </div>
      )}

      {!answered ? (
        <button
          onClick={handleSubmit}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full transition-all text-lg"
        >
          Submit
        </button>
      ) : (
        <button
          onClick={handleNext}
          className="px-8 py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-full transition-all text-lg"
        >
          {currentQuestion === questions.length - 1 ? "Finish! 🎉" : "Next →"}
        </button>
      )}
    </div>
  )
}
