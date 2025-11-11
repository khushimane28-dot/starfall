"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { useState } from "react"
import Link from "next/link"
import RewardsDisplay from "@/components/rewards-display"

const englishGames = [
  {
    id: "word-builder",
    title: "Word Builder",
    icon: "🔤",
    description: "Build words letter by letter with AI guidance",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "sentence-quest",
    title: "Sentence Quest",
    icon: "📝",
    description: "Arrange words into correct sentences",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "story-teller",
    title: "Story Teller",
    icon: "📖",
    description: "Listen to stories and answer questions",
    color: "from-green-500 to-emerald-500",
  },
  {
    id: "rhyme-rider",
    title: "Rhyme Rider",
    icon: "🎵",
    description: "Find words that rhyme with AI narrator",
    color: "from-orange-500 to-red-500",
  },
]

export default function EnglishPage() {
  const [stars] = useState(200)

  return (
    <main className="min-h-screen bg-black">
      <Header />
      <RewardsDisplay stars={stars} />

      {/* Page Title */}
      <section className="relative py-8 px-6 text-center">
        <h1
          className="text-6xl md:text-7xl font-black text-center"
          style={{
            background: "linear-gradient(180deg, #60A5FA 0%, #3B82F6 50%, #1E40AF 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          English Games
        </h1>
        <p className="text-cyan-300 text-lg mt-4">Learn English through interactive storytelling</p>
      </section>

      {/* Games Grid */}
      <section className="relative py-12 px-6 bg-black">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {englishGames.map((game) => (
            <Link
              key={game.id}
              href={`/english/${game.id}`}
              className="group relative overflow-hidden rounded-xl border-3 border-cyan-500 bg-black/80 p-8 transition-all duration-300 hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-500/50 hover:-translate-y-2"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-cyan-500/10 to-blue-500/10" />
              <div className="relative z-10">
                <div className="text-6xl mb-4">{game.icon}</div>
                <h2 className="text-3xl font-bold text-white mb-2">{game.title}</h2>
                <p className="text-cyan-200 mb-6">{game.description}</p>
                <span className="inline-block px-6 py-2 bg-cyan-500/30 border border-cyan-400 rounded-full text-cyan-300 font-bold hover:bg-cyan-500/50 transition-colors">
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
          className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full transition-all"
        >
          ← Back Home
        </Link>
      </section>

      <Footer />
    </main>
  )
}
