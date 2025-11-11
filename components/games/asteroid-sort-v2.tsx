"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { playSoundEffect } from "@/lib/sound-effects"
import { createConfetti } from "@/lib/confetti"

interface Asteroid {
  id: string
  x: number
  y: number
  vx: number
  vy: number
  numerator: number
  denominator: number
  multiplier: number
  targetDecimal: number
  solved: boolean
}

interface DockingStation {
  id: string
  x: number
  y: number
  occupied: boolean
}

const asteroidProblems = [
  { numerator: 3, denominator: 5, multiplier: 2, targetDecimal: 1.2 },
  { numerator: 1, denominator: 4, multiplier: 3, targetDecimal: 0.75 },
  { numerator: 2, denominator: 3, multiplier: 2, targetDecimal: 1.333 },
  { numerator: 3, denominator: 4, multiplier: 2, targetDecimal: 1.5 },
  { numerator: 1, denominator: 2, multiplier: 4, targetDecimal: 2 },
  { numerator: 5, denominator: 8, multiplier: 2, targetDecimal: 1.25 },
  { numerator: 2, denominator: 5, multiplier: 3, targetDecimal: 1.2 },
  { numerator: 7, denominator: 10, multiplier: 2, targetDecimal: 1.4 },
]

export default function AsteroidSortV2() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [asteroids, setAsteroids] = useState<Asteroid[]>([])
  const [dockingStations, setDockingStations] = useState<DockingStation[]>([
    { id: "dock-1", x: 100, y: 500, occupied: false },
    { id: "dock-2", x: 300, y: 500, occupied: false },
    { id: "dock-3", x: 500, y: 500, occupied: false },
  ])
  const [score, setScore] = useState(0)
  const [shield, setShield] = useState(100)
  const [battery, setBattery] = useState(0)
  const [questionsAnswered, setQuestionsAnswered] = useState(0)
  const [gameActive, setGameActive] = useState(true)
  const [selectedAsteroid, setSelectedAsteroid] = useState<string | null>(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [timer, setTimer] = useState(120)

  const totalQuestions = 8

  // Spawn asteroids
  useEffect(() => {
    if (!gameActive || questionsAnswered >= totalQuestions) return

    const interval = setInterval(() => {
      const problem = asteroidProblems[Math.floor(Math.random() * asteroidProblems.length)]
      const newAsteroid: Asteroid = {
        id: `asteroid-${Date.now()}-${Math.random()}`,
        x: Math.random() * 600 + 100,
        y: -50,
        vx: (Math.random() - 0.5) * 2,
        vy: Math.random() * 2 + 1,
        numerator: problem.numerator,
        denominator: problem.denominator,
        multiplier: problem.multiplier,
        targetDecimal: problem.targetDecimal,
        solved: false,
      }
      setAsteroids((prev) => [...prev, newAsteroid])
    }, 2000)

    return () => clearInterval(interval)
  }, [gameActive, questionsAnswered])

  // Animation loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const animate = () => {
      ctx.fillStyle = "#000"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw stars
      ctx.fillStyle = "#fff"
      for (let i = 0; i < 100; i++) {
        const x = (i * 73) % canvas.width
        const y = (i * 37) % canvas.height
        ctx.fillRect(x, y, 1, 1)
      }

      // Update and draw asteroids
      setAsteroids((prev) =>
        prev
          .map((asteroid) => ({
            ...asteroid,
            x: selectedAsteroid === asteroid.id ? asteroid.x : asteroid.x + asteroid.vx,
            y: selectedAsteroid === asteroid.id ? asteroid.y : asteroid.y + asteroid.vy,
          }))
          .filter((asteroid) => {
            if (asteroid.y > canvas.height && !asteroid.solved) {
              setShield(Math.max(0, shield - 10))
              playSoundEffect("failure")
              return false
            }
            return true
          }),
      )

      // Draw docking stations
      dockingStations.forEach((dock) => {
        ctx.fillStyle = dock.occupied ? "#0f0" : "#0ff"
        ctx.fillRect(dock.x - 30, dock.y, 60, 40)
        ctx.strokeStyle = "#fff"
        ctx.lineWidth = 2
        ctx.strokeRect(dock.x - 30, dock.y, 60, 40)
      })

      // Draw asteroids
      asteroids.forEach((asteroid) => {
        ctx.save()
        ctx.translate(asteroid.x, asteroid.y)
        ctx.rotate((asteroid.x + asteroid.y) * 0.01)

        ctx.fillStyle = "#ff6600"
        ctx.beginPath()
        ctx.arc(0, 0, 20, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = "#fff"
        ctx.font = "bold 10px Arial"
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ctx.fillText(`${asteroid.numerator}/${asteroid.denominator}×${asteroid.multiplier}`, 0, 0)

        ctx.restore()
      })

      requestAnimationFrame(animate)
    }

    animate()
  }, [asteroids, dockingStations, selectedAsteroid, shield])

  // Timer
  useEffect(() => {
    if (!gameActive || timer <= 0) return

    const interval = setInterval(() => {
      setTimer((t) => {
        if (t <= 1) {
          setGameActive(false)
          return 0
        }
        return t - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [gameActive, timer])

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    for (const asteroid of asteroids) {
      const dist = Math.sqrt((asteroid.x - mouseX) ** 2 + (asteroid.y - mouseY) ** 2)
      if (dist < 25) {
        setSelectedAsteroid(asteroid.id)
        setDragOffset({ x: mouseX - asteroid.x, y: mouseY - asteroid.y })
        break
      }
    }
  }

  const handleCanvasMouseMove = (e: React.MouseEvent) => {
    if (!selectedAsteroid) return

    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    setAsteroids((prev) =>
      prev.map((a) => (a.id === selectedAsteroid ? { ...a, x: mouseX - dragOffset.x, y: mouseY - dragOffset.y } : a)),
    )
  }

  const handleCanvasMouseUp = () => {
    if (!selectedAsteroid) return

    const asteroid = asteroids.find((a) => a.id === selectedAsteroid)
    if (!asteroid) {
      setSelectedAsteroid(null)
      return
    }

    // Check if near any docking station
    for (const dock of dockingStations) {
      const dist = Math.sqrt((asteroid.x - dock.x) ** 2 + (asteroid.y - dock.y) ** 2)
      if (dist < 50 && !dock.occupied) {
        playSoundEffect("success")
        setScore(score + 1)
        setBattery(Math.min(100, battery + 25))
        setAsteroids((prev) => prev.filter((a) => a.id !== selectedAsteroid))
        setDockingStations((prev) => prev.map((d) => (d.id === dock.id ? { ...d, occupied: true } : d)))
        setQuestionsAnswered(questionsAnswered + 1)

        if (questionsAnswered + 1 >= totalQuestions) {
          createConfetti()
          setGameActive(false)
        }

        setTimeout(() => {
          setDockingStations((prev) => prev.map((d) => (d.id === dock.id ? { ...d, occupied: false } : d)))
        }, 1500)
        break
      }
    }

    setSelectedAsteroid(null)
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-4 bg-black">
      {/* HUD */}
      <div className="flex justify-between w-full max-w-2xl">
        <div className="text-cyan-300">
          <p className="font-bold">Shield: {shield}%</p>
          <div className="w-32 h-4 bg-gray-800 rounded border border-cyan-500">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded transition-all"
              style={{ width: `${shield}%` }}
            />
          </div>
        </div>
        <div className="text-yellow-300 text-center">
          <p className="font-bold">{Math.ceil(timer)}s</p>
          <p className="text-sm">Time Left</p>
        </div>
        <div className="text-green-300">
          <p className="font-bold">Battery: {battery}%</p>
          <div className="w-32 h-4 bg-gray-800 rounded border border-green-500">
            <div
              className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded transition-all"
              style={{ width: `${battery}%` }}
            />
          </div>
        </div>
      </div>

      {/* Canvas */}
      <canvas
        ref={canvasRef}
        width={700}
        height={600}
        onMouseDown={handleCanvasMouseDown}
        onMouseMove={handleCanvasMouseMove}
        onMouseUp={handleCanvasMouseUp}
        onMouseLeave={handleCanvasMouseUp}
        className="border-4 border-cyan-500 rounded-lg cursor-move bg-black"
      />

      {/* Score */}
      <div className="text-center">
        <p className="text-3xl font-bold text-white">
          Score: {score}/{totalQuestions}
        </p>
        <p className="text-cyan-300">Drag asteroids to docking stations!</p>
      </div>

      {/* Game Over */}
      {!gameActive && (
        <div className="text-center">
          <p className="text-4xl font-bold text-cyan-400 mb-4">Level Complete!</p>
          <button
            onClick={() => window.location.reload()}
            className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-full"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  )
}
