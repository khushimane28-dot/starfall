"use client"

import { useEffect, useState } from "react"

interface ShieldDamageEffectProps {
  isActive: boolean
  duration?: number
}

export default function ShieldDamageEffect({ isActive, duration = 300 }: ShieldDamageEffectProps) {
  const [showEffect, setShowEffect] = useState(isActive)

  useEffect(() => {
    if (isActive) {
      setShowEffect(true)
      const timer = setTimeout(() => setShowEffect(false), duration)
      return () => clearTimeout(timer)
    }
  }, [isActive, duration])

  if (!showEffect) return null

  return (
    <>
      <div className="fixed inset-0 pointer-events-none z-40 bg-red-500/30 animate-pulse" />
      <div className="fixed inset-0 pointer-events-none z-40">
        {/* Impact lines */}
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute border-l-2 border-red-400 animate-pulse"
            style={{
              left: `${(i / 8) * 100}%`,
              top: 0,
              height: "100%",
              opacity: 0.3,
              animation: `shimmer ${0.5 + i * 0.05}s ease-out`,
            }}
          />
        ))}
      </div>

      {/* Sparks around the screen edge */}
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="fixed w-1 h-1 bg-yellow-400 rounded-full pointer-events-none z-40"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `spark-fly ${0.6 + Math.random() * 0.4}s ease-out forwards`,
          }}
        />
      ))}

      <style jsx>{`
        @keyframes shimmer {
          0% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.7;
          }
          100% {
            opacity: 0;
          }
        }
        @keyframes spark-fly {
          0% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(0);
          }
        }
      `}</style>
    </>
  )
}
