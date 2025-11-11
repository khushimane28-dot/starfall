"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"
import AsteroidSortV2 from "@/components/games/asteroid-sort-v2"

export default function AsteroidSortPage() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <Link
        href="/math"
        className="inline-block m-6 px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-full transition-all"
      >
        ← Back to Math Games
      </Link>
      <AsteroidSortV2 />
      <Footer />
    </main>
  )
}
