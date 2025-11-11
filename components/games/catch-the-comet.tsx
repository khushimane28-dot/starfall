"use client"

import { useEffect, useState } from "react"
import { playSoundEffect } from "@/lib/sound-effects"

interface Props {
  onEarn?: (count: number) => void
}

export default function CatchTheComet({ onEarn }: Props) {
  const [score, setScore] = useState(0)
  const [targets, setTargets] = useState<{ id: number; value: string }[]>([])
  const [decimals, setDecimals] = useState<{ id: number; value: string }[]>([])

  useEffect(() => {
    const fractions = ["1/2", "1/4", "3/4", "1/3", "7/8", "9/25"]
    const decimalVals = ["0.5", "0.25", "0.75", "0.333", "0.875", "0.36"]

    const t = fractions.map((f, i) => ({ id: i, value: f }))
    const d = decimalVals.map((v, i) => ({ id: i, value: v }))

    // shuffle decimals for gameplay
    for (let i = d.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[d[i], d[j]] = [d[j], d[i]]
    }

    setTargets(t)
    setDecimals(d)
  }, [])

  const handleDrop = (decId: number, targetId: number) => {
    const mapping: Record<string, string> = {
      "1/2": "0.5",
      "1/4": "0.25",
      "3/4": "0.75",
      "1/3": "0.333",
      "7/8": "0.875",
      "9/25": "0.36",
    }

    const dec = decimals.find((d) => d.id === decId)
    const tar = targets.find((t) => t.id === targetId)

    if (!dec || !tar) return

    if (mapping[tar.value] === dec.value) {
      playSoundEffect("success")
      setScore((s) => s + 1)
      setDecimals((prev) => prev.filter((p) => p.id !== decId))
      setTargets((prev) => prev.filter((p) => p.id !== targetId))
      if (onEarn) onEarn(1)
    } else {
      playSoundEffect("click")
      // small shake animation by toggling a CSS class could be added here
    }
  }

  return (
    <div className="relative w-full h-80 bg-gradient-to-br from-black to-blue-900 rounded-lg p-4">
      <div className="text-white font-bold mb-2">Score: {score}</div>
      <div className="flex gap-4">
        <div className="flex-1 grid grid-cols-3 gap-4">
          {targets.map((t) => (
            <div
              key={t.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                const decId = Number(e.dataTransfer.getData("text/plain"))
                handleDrop(decId, t.id)
              }}
              className="bg-white/5 rounded-lg p-4 text-center text-cyan-200 min-h-[72px] flex items-center justify-center transition-transform hover:scale-105"
            >
              <div className="text-lg font-bold">{t.value}</div>
            </div>
          ))}
        </div>

        <div className="w-48 grid gap-2">
          {decimals.map((d) => (
            <button
              key={d.id}
              draggable
              onDragStart={(e) => e.dataTransfer.setData("text/plain", String(d.id))}
              onClick={() => {
                // fallback for touch: prompt to select target
                const targetIds = targets.map((t) => `${t.id}: ${t.value}`).join("\n")
                const pick = prompt(`Choose target by id:\n${targetIds}`)
                const tid = pick ? Number(pick.split(":")[0]) : NaN
                if (!Number.isNaN(tid)) handleDrop(d.id, tid)
              }}
              className="bg-yellow-500 text-black font-bold py-2 rounded-lg touch-manipulation"
            >
              {d.value}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 text-sm text-white/60">Drag decimals into the matching fraction bubbles. (Touch: tap a decimal then enter a target id.)</div>
    </div>
  )
}
