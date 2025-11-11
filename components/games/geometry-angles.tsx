"use client"

import { useState } from "react"
import { useRef, useEffect } from "react"

interface GeometryAnglesProps {
  onComplete: () => void
}

export default function GeometryAngles({ onComplete }: GeometryAnglesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [userAnswer, setUserAnswer] = useState("")

  const questions = [
    { angle: 45, correct: 45 },
    { angle: 90, correct: 90 },
    { angle: 135, correct: 135 },
    { angle: 60, correct: 60 },
    { angle: 120, correct: 120 },
  ]

  const question = questions[currentQuestion]

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = 300
    canvas.height = 300

    // Draw angle
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.strokeStyle = "#FBBF24"
    ctx.fillStyle = "#FBBF24"
    ctx.lineWidth = 3

    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    const radius = 80

    // Draw the two lines forming the angle
    ctx.beginPath()
    ctx.moveTo(centerX, centerY)
    ctx.lineTo(centerX + radius, centerY)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(centerX, centerY)
    const angleRad = (question.angle * Math.PI) / 180
    ctx.lineTo(centerX + radius * Math.cos(angleRad), centerY - radius * Math.sin(angleRad))
    ctx.stroke()

    // Draw arc
    ctx.beginPath()
    ctx.arc(centerX, centerY, 30, -Math.PI / 2, -Math.PI / 2 + angleRad, false)
    ctx.stroke()

    // Draw angle label
    ctx.fillStyle = "#FBBF24"
    ctx.font = "bold 24px Arial"
    ctx.fillText(`${question.angle}°`, centerX + 45, centerY - 15)
  }, [question.angle])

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
        Angle Challenge! {score}/{questions.length}
      </h2>

      <canvas ref={canvasRef} className="border-2 border-yellow-400 rounded-lg bg-gray-900" />

      <div className="text-white text-center">
        <p className="text-xl mb-4">What is the measure of this angle?</p>
        <input
          type="number"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          disabled={answered}
          placeholder="Enter degrees..."
          className="px-4 py-2 text-lg rounded-lg bg-white text-black font-bold text-center w-32"
          onKeyPress={(e) => e.key === "Enter" && !answered && handleSubmit()}
        />
        <p className="text-sm mt-2">°</p>
      </div>

      {answered && (
        <div
          className={`text-2xl font-bold ${Number.parseInt(userAnswer) === question.correct ? "text-green-400" : "text-red-400"}`}
        >
          {Number.parseInt(userAnswer) === question.correct ? "✓ Correct!" : `✗ Wrong! Answer: ${question.correct}°`}
        </div>
      )}

      {!answered ? (
        <button
          onClick={handleSubmit}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full transition-all"
        >
          Check Answer
        </button>
      ) : (
        <button
          onClick={handleNext}
          className="px-8 py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-full transition-all"
        >
          {currentQuestion === questions.length - 1 ? "Finish! 🎉" : "Next →"}
        </button>
      )}
    </div>
  )
}
