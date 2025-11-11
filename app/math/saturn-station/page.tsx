"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"
import SaturnDecimalQuest from "@/components/games/saturn-decimal-quest"

export default function SaturnStationPage() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <Link
        href="/math"
        className="inline-block m-6 px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-full transition-all"
      >
        ← Back to Math Games
      </Link>

      {/* Brief synopsis so the interactive game is the primary focus */}
      <section className="max-w-4xl mx-auto p-6 m-6 text-white text-center">
        <h1 className="text-4xl font-extrabold text-cyan-300">Saturn Station</h1>
        <p className="mt-3 text-cyan-200 max-w-2xl mx-auto">
          Help Astro convert fraction crystals into decimal fuel across three moons. Select a moon to start — easy levels use multiple-choice, medium and hard
          use text entry. Earn Decimal Stars and unlock a fun mini-game when you collect 5 stars.
        </p>
      </section>

      <SaturnDecimalQuest />
      <Footer />
    </main>
  )
}
