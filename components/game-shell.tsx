"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { gameAudio } from "@/lib/game-audio"

interface GameShellProps {
  title: string
  description: string
  children: React.ReactNode
}

export function GameShell({ title, description, children }: GameShellProps) {
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    const savedMute = localStorage.getItem("gameMuted") === "true"
    setIsMuted(savedMute)
    gameAudio.setMuted(savedMute)
  }, [])

  const toggleMute = () => {
    const newMuted = !isMuted
    setIsMuted(newMuted)
    gameAudio.setMuted(newMuted)
    localStorage.setItem("gameMuted", newMuted.toString())
  }

  return (
    <main className="min-h-screen bg-black relative overflow-hidden">
      {/* Space background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950 via-black to-black opacity-40" />
        {Array.from({ length: 80 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 0.5 + "px",
              height: Math.random() * 2 + 0.5 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              opacity: Math.random() * 0.8 + 0.2,
              animation: `twinkle ${Math.random() * 3 + 2}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Floating planets/asteroids */}
      <div className="fixed inset-0 pointer-events-none opacity-30">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-cyan-500/30"
            style={{
              width: Math.random() * 100 + 50 + "px",
              height: Math.random() * 100 + 50 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              animation: `float ${Math.random() * 10 + 20}s infinite linear`,
            }}
          />
        ))}
      </div>

      {/* Top HUD bar */}
      <div className="relative z-20 bg-black/80 border-b-2 border-cyan-500/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/games" className="text-cyan-400 hover:text-cyan-300 font-bold text-sm transition-colors">
            ← Back to Games
          </Link>
          <div className="flex-1 text-center">
            <h1 className="text-xl font-bold text-white">{title}</h1>
            <p className="text-cyan-300 text-xs">{description}</p>
          </div>
          <button
            onClick={toggleMute}
            className="px-3 py-2 bg-cyan-500/20 border border-cyan-400 rounded text-cyan-300 text-sm font-semibold hover:bg-cyan-500/40 transition-colors"
          >
            {isMuted ? "🔇 Muted" : "🔊 Sound"}
          </button>
        </div>
      </div>

      {/* Game content */}
      <div className="relative z-10">{children}</div>

      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(20px) translateX(10px); }
        }
      `}</style>
    </main>
  )
}