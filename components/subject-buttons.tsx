"use client"
import Link from "next/link"
import { useState, useEffect } from "react"

export default function SubjectButtons() {
  const [starStyles, setStarStyles] = useState<React.CSSProperties[]>([]);

  useEffect(() => {
    const styles = Array.from({ length: 50 }).map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      width: `${Math.random() * 2 + 0.5}px`,
      height: `${Math.random() * 2 + 0.5}px`,
      opacity: Math.random() * 0.5 + 0.2,
    }));
    setStarStyles(styles);
  }, []);

  return (
    <section className="relative py-20 px-6 bg-black">
      <div className="absolute inset-0 pointer-events-none">
        {/* Background stars */}
        {starStyles.map((style, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={style}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 justify-center items-center">
          {/* English Button */}
          <Link
            href="/english"
            className="group relative w-72 h-48 bg-gradient-to-br from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 rounded-3xl border-4 border-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-transparent opacity-0 group-hover:opacity-10 transition-opacity" />
            <span className="text-white font-black text-4xl drop-shadow-lg">ENGLISH</span>
          </Link>

          {/* Math Button */}
          <Link
            href="/math"
            className="group relative w-72 h-48 bg-gradient-to-br from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 rounded-3xl border-4 border-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-transparent opacity-0 group-hover:opacity-10 transition-opacity" />
            <span className="text-white font-black text-4xl drop-shadow-lg">MATH</span>
          </Link>
        </div>
      </div>
    </section>
  )
}