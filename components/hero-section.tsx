"use client"

import { useEffect, useState } from "react"
import { getSettings } from "@/lib/settings"

export default function HeroSection() {
  const [stars, setStars] = useState<Array<{ x: number; y: number; size: number; opacity: number }>>([])
  const [hideGrades, setHideGrades] = useState(false)

  useEffect(() => {
    // Generate random stars
    const generatedStars = Array.from({ length: 100 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.7 + 0.3,
    }))
    setStars(generatedStars)

    const settings = getSettings()
    setHideGrades(settings.hideGrades)
  }, [])

  useEffect(() => {
    const handleStorageChange = () => {
      const settings = getSettings()
      setHideGrades(settings.hideGrades)
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-gray-900 via-black to-black">
      {/* Starfield Background */}
      <div className="absolute inset-0">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>

      {/* Decorative Planets and Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 opacity-60">
        <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-600 rounded-full shadow-lg" />
      </div>
      <div className="absolute top-20 right-16 w-24 h-24 opacity-50">
        <div className="w-full h-full bg-gradient-to-br from-purple-900 to-purple-600 rounded-full shadow-xl" />
      </div>
      <div className="absolute bottom-20 left-16 w-16 h-16 opacity-40">
        <div className="w-full h-full bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full shadow-lg" />
      </div>

      {/* Main 3D Planet - Simulated with CSS */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-96 h-96">
          {/* Planet outer glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-radial from-blue-400 via-green-400 to-transparent opacity-30 blur-3xl" />

          {/* Planet sphere */}
          <div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-green-300 via-blue-300 to-blue-500 shadow-2xl"
            style={{
              boxShadow: "0 0 80px rgba(59, 130, 246, 0.5), inset -20px -20px 60px rgba(0,0,0,0.3)",
            }}
          />

          {/* Planet pattern overlay */}
          <div
            className="absolute inset-0 rounded-full opacity-40"
            style={{
              background: "radial-gradient(ellipse at 30% 30%, rgba(34, 197, 94, 0.4) 0%, transparent 50%)",
            }}
          />
        </div>
      </div>

      {/* Title and Buttons Container */}
      <div className="relative z-10 text-center">
        {!hideGrades && (
          <h1
            className="text-7xl md:text-8xl font-black mb-12 text-center"
            style={{
              background: "linear-gradient(180deg, #FBBF24 0%, #F59E0B 50%, #F97316 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "0 4px 12px rgba(0, 0, 0, 0.5)",
              filter: "drop-shadow(0 0 20px rgba(251, 191, 36, 0.3))",
            }}
          >
            Grades 4,5
          </h1>
        )}

        {/* Subject Buttons */}
        <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
          <button className="px-12 py-6 bg-gradient-to-br from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 text-white font-black text-2xl md:text-3xl rounded-3xl border-4 border-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            ENGLISH
          </button>
          <button className="px-12 py-6 bg-gradient-to-br from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 text-white font-black text-2xl md:text-3xl rounded-3xl border-4 border-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            MATH
          </button>
        </div>
      </div>

      {/* Floating Clouds */}
      <div className="absolute top-1/3 left-1/4 w-32 h-16 opacity-40">
        <div className="w-full h-full bg-gradient-to-r from-purple-300 to-purple-100 rounded-full blur-2xl" />
      </div>
      <div className="absolute bottom-1/3 right-1/4 w-40 h-20 opacity-40">
        <div className="w-full h-full bg-gradient-to-r from-blue-300 to-blue-100 rounded-full blur-2xl" />
      </div>
    </section>
  )
}
