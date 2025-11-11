"use client"

import Link from "next/link"
import Header from "@/components/header"
import { useState, useEffect } from "react"

interface GameCard {
  id: string
  title: string
  description: string
  icon: string
  color: string
}

const games: GameCard[] = [
  {
    id: "asteroid-sort",
    title: "Asteroid Sort",
    description: "Sort fractions by dragging asteroids to the correct zones",
    icon: "☄️",
    color: "from-indigo-600 to-cyan-500",
  },
  {
    id: "docking-station",
    title: "Docking Station",
    description: "Guide all ships to their designated docking bays",
    icon: "🛸",
    color: "from-cyan-600 to-blue-500",
  },
  {
    id: "saturn-station",
    title: "Saturn Station",
    description: "Convert fractions to decimals with precision",
    icon: "🪐",
    color: "from-blue-600 to-cyan-500",
  },
  {
    id: "average-racers",
    title: "Average Racers",
    description: "Calculate averages in a high-speed race",
    icon: "🏎️",
    color: "from-purple-600 to-pink-500",
  },
  {
    id: "pizza-pandemonium",
    title: "Pizza Pandemonium",
    description: "Slice pizzas to match fraction targets",
    icon: "🍕",
    color: "from-orange-600 to-red-500",
  },
  {
    id: "slingshot-symmetry",
    title: "Slingshot Symmetry",
    description: "Find lines of symmetry in shapes",
    icon: "✨",
    color: "from-green-600 to-emerald-500",
  },
  {
    id: "you-vs-goalie",
    title: "You vs Goalie",
    description: "Compare decimals in a penalty shootout",
    icon: "⚽",
    color: "from-yellow-600 to-orange-500",
  },
]

export default function GamesHub() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <main className="min-h-screen bg-black relative overflow-hidden">
      {/* Space background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950 via-black to-black opacity-50" />
        {Array.from({ length: 100 }).map((_, i) => (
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

      <Header />

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">Game Station</h1>
          <p className="text-cyan-300 text-lg">Choose a game to master your math skills</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {games.map((game) => (
            <Link key={game.id} href={`/games/${game.id}`} className="group relative">
              <div className="relative overflow-hidden rounded-lg border-2 border-cyan-500/50 bg-black/80 p-6 transition-all duration-300 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/50 hover:-translate-y-1">
                {/* Neon frame glow */}
                <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-r from-cyan-500/20 to-blue-500/20" />

                <div className="relative z-10">
                  <div className="text-5xl mb-3">{game.icon}</div>
                  <h2 className="text-xl font-bold text-white mb-2">{game.title}</h2>
                  <p className="text-cyan-200 text-sm">{game.description}</p>
                  <div className="mt-4 inline-block px-3 py-1 bg-cyan-500/20 border border-cyan-400 rounded text-cyan-300 text-xs font-semibold">
                    Play Now
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>
    </main>
  )
}
