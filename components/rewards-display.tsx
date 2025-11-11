"use client"

import { useEffect, useState } from "react"

interface RewardsDisplayProps {
  stars?: number
  showLevel?: boolean
}

export default function RewardsDisplay({ stars = 0, showLevel = true }: RewardsDisplayProps) {
  const [displayStars, setDisplayStars] = useState(stars)
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    if (stars > displayStars) {
      setAnimated(true)
      setDisplayStars(stars)
      setTimeout(() => setAnimated(false), 600)
    }
  }, [stars, displayStars])

  const level = Math.floor(displayStars / 100) + 1

  return (
    <div
      className={`fixed top-4 right-4 z-50 bg-black/80 backdrop-blur-sm border-2 border-yellow-400 rounded-full px-6 py-3 flex items-center gap-3 transition-all duration-300 ${animated ? "scale-110" : "scale-100"}`}
    >
      <span className="text-2xl animate-spin" style={{ animationDuration: animated ? "0.6s" : "3s" }}>
        ⭐
      </span>
      <div className="flex items-center gap-2">
        <span className="text-white font-bold text-lg">{displayStars}</span>
        {showLevel && (
          <span className="text-xs bg-yellow-400 text-black px-2 py-1 rounded-full font-bold">Lvl {level}</span>
        )}
      </div>
    </div>
  )
}
