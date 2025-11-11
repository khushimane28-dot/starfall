"use client"

interface HUDPanelsProps {
  shieldPower: number
  batteryPower: number
  score: number
  level: number
}

export function HUDPanels({ shieldPower, batteryPower, score, level }: HUDPanelsProps) {
  return (
    <>
      {/* Left Battery Panel */}
      <div className="fixed left-4 top-32 z-20 w-24">
        <div className="border-2 border-yellow-400 rounded-lg p-3 bg-black/80 backdrop-blur-sm">
          <div className="text-yellow-400 text-xs font-bold mb-2">BATTERY</div>
          <div className="h-32 bg-black border border-yellow-400/50 rounded relative overflow-hidden">
            <div
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-yellow-400 to-yellow-500 transition-all duration-300"
              style={{ height: `${batteryPower}%` }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-yellow-300 text-sm font-bold">{batteryPower}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Shield Panel */}
      <div className="fixed right-4 top-32 z-20 w-24">
        <div className="border-2 border-red-500 rounded-lg p-3 bg-black/80 backdrop-blur-sm">
          <div className="text-red-500 text-xs font-bold mb-2">SHIELD</div>
          <div className="h-32 bg-black border border-red-500/50 rounded relative overflow-hidden">
            <div
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-red-500 to-red-400 transition-all duration-300"
              style={{ height: `${shieldPower}%` }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-red-300 text-sm font-bold">{shieldPower}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Top Score Display */}
      <div className="fixed top-32 left-1/2 -translate-x-1/2 z-20">
        <div className="border-2 border-cyan-400 rounded-lg p-4 bg-black/80 backdrop-blur-sm min-w-48 text-center">
          <div className="flex justify-between gap-8">
            <div>
              <div className="text-cyan-400 text-xs font-bold mb-1">SCORE</div>
              <div className="text-cyan-300 text-2xl font-bold">{score.toString().padStart(5, "0")}</div>
            </div>
            <div>
              <div className="text-cyan-400 text-xs font-bold mb-1">LEVEL</div>
              <div className="text-cyan-300 text-2xl font-bold">{level}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
