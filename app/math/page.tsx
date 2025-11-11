"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { useState } from "react"
import Link from "next/link"
import RewardsDisplay from "@/components/rewards-display"

const mathGames = [
  {
    id: "saturn-station",
    title: "Saturn Station",
    icon: "🪐",
    description: "Convert fractions to decimals with precision",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "math-racers",
    title: "Math Racers: Speed of Numbers",
    icon: "🏁",
    description: "Solve problems to fuel your race car — Multiplication, Division, and Speed problems.",
    color: "from-red-500 to-pink-500",
  },
  {
    id: "average-racers",
    title: "Average Racers",
    icon: "🏎️",
    description: "Calculate averages in a high-speed space race",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "pizza-pandemonium",
    title: "Pizza Pandemonium",
    icon: "🍕",
    description: "Slice pizzas to match fraction targets",
    color: "from-orange-500 to-red-500",
  },
  {
    id: "asteroid-sort",
    title: "Asteroid Sort",
    icon: "☄️",
    description: "Multiply and divide fractions before asteroids hit",
    color: "from-yellow-500 to-orange-500",
  },
  {
    id: "slingshot-symmetry",
    title: "Slingshot Symmetry",
    icon: "✨",
    description: "Find lines of symmetry in geometric shapes",
    color: "from-green-500 to-emerald-500",
  },
  {
    id: "you-vs-goalie",
    title: "You vs Goalie",
    icon: "⚽",
    description: "Compare decimals in a penalty shootout",
    color: "from-red-500 to-pink-500",
  },
]

export default function MathPage() {
  const [stars] = useState(150)

  return (
    <main className="min-h-screen bg-black">
      <Header />
      <RewardsDisplay stars={stars} />

      {/* Page Title */}
      <section className="relative py-8 px-6 text-center">
        <h1
          className="text-6xl md:text-7xl font-black text-center"
          style={{
            background: "linear-gradient(180deg, #FBBF24 0%, #F59E0B 50%, #F97316 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Math Games
        </h1>
        <p className="text-cyan-300 text-lg mt-4">Master math through space adventures!</p>
      </section>

      {/* Games Grid */}
      <section className="relative py-12 px-6 bg-black">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {mathGames.map((game) => (
            <Link
              key={game.id}
              href={`/math/${game.id}`}
              className="group relative overflow-hidden rounded-xl border-3 border-yellow-500 bg-black/80 p-8 transition-all duration-300 hover:border-yellow-300 hover:shadow-lg hover:shadow-yellow-500/50 hover:-translate-y-2"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-yellow-500/10 to-orange-500/10" />
              <div className="relative z-10">
                <div className="text-6xl mb-4">{game.icon}</div>
                <h2 className="text-3xl font-bold text-white mb-2">{game.title}</h2>
                <p className="text-yellow-200 mb-6">{game.description}</p>
                <span className="inline-block px-6 py-2 bg-yellow-500/30 border border-yellow-400 rounded-full text-yellow-300 font-bold hover:bg-yellow-500/50 transition-colors">
                  Play Game →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Back Button */}
      <section className="relative py-8 px-6 text-center">
        <Link
          href="/"
          className="inline-block px-8 py-4 bg-yellow-600 hover:bg-yellow-500 text-white font-bold rounded-full transition-all"
        >
          ← Back Home
        </Link>
      </section>

      <Footer />
    </main>
  )
}
