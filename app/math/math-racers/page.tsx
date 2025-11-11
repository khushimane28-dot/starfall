"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import MathRacers from "@/components/games/math-racers"

export default function MathRacersPage() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <div className="m-6">
        <a href="/math" className="inline-block px-4 py-2 bg-cyan-600 text-white rounded">← Back to Math Games</a>
      </div>

      <MathRacers />

      <Footer />
    </main>
  )
}
