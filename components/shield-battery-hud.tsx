"use client"

import { useState, useEffect } from "react"

interface ShieldBatteryHUDProps {
  shieldLevel?: number
  batteryLevel?: number
  maxShield?: number
  maxBattery?: number
  onShieldBreak?: () => void
  onBatteryDepleted?: () => void
}

export default function ShieldBatteryHUD({
  shieldLevel = 100,
  batteryLevel = 100,
  maxShield = 100,
  maxBattery = 100,
  onShieldBreak,
  onBatteryDepleted,
}: ShieldBatteryHUDProps) {
  const [shield, setShield] = useState(shieldLevel)
  const [battery, setBattery] = useState(batteryLevel)
  const [shieldDamaged, setShieldDamaged] = useState(false)
  const [batteryLow, setBatteryLow] = useState(false)

  useEffect(() => {
    setShield(shieldLevel)
    if (shieldLevel === 0 && onShieldBreak) {
      onShieldBreak()
    }
    if (shieldLevel < maxShield * 0.3) {
      setShieldDamaged(true)
    } else {
      setShieldDamaged(false)
    }
  }, [shieldLevel, maxShield, onShieldBreak])

  useEffect(() => {
    setBattery(batteryLevel)
    if (batteryLevel === 0 && onBatteryDepleted) {
      onBatteryDepleted()
    }
    if (batteryLevel < maxBattery * 0.2) {
      setBatteryLow(true)
    } else {
      setBatteryLow(false)
    }
  }, [batteryLevel, maxBattery, onBatteryDepleted])

  const shieldPercentage = (shield / maxShield) * 100
  const batteryPercentage = (battery / maxBattery) * 100

  const getShieldColor = () => {
    if (shieldPercentage > 66) return "from-cyan-400 to-blue-500"
    if (shieldPercentage > 33) return "from-yellow-400 to-orange-500"
    return "from-red-500 to-orange-600"
  }

  const getBatteryColor = () => {
    if (batteryPercentage > 50) return "from-green-400 to-emerald-500"
    if (batteryPercentage > 20) return "from-yellow-400 to-orange-500"
    return "from-red-500 to-orange-600"
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-6 bg-black/80 border-2 border-cyan-500/30 rounded-lg p-6 backdrop-blur-sm max-w-xs">
      {/* Shield System */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <label className="text-cyan-300 font-semibold flex items-center gap-2">
            <span className={`${shieldDamaged ? "animate-pulse" : ""}`}>🛡️</span>
            SHIELD
          </label>
          <span className={`font-bold ${shield <= 0 ? "text-red-500" : "text-cyan-300"}`}>
            {Math.floor(shield)}/{maxShield}
          </span>
        </div>
        <div className="relative w-full h-6 bg-gray-900 rounded-full overflow-hidden border-2 border-cyan-500/50">
          <div
            className={`h-full bg-gradient-to-r ${getShieldColor()} transition-all duration-500 flex items-center justify-center text-xs font-bold text-white shadow-lg`}
            style={{ width: `${Math.max(0, shieldPercentage)}%` }}
          >
            {shieldPercentage > 10 && (
              <span className={shieldDamaged ? "animate-pulse" : ""}>{Math.floor(shieldPercentage)}%</span>
            )}
          </div>
          <div className="absolute inset-0 opacity-30 pointer-events-none">
            <svg className="w-full h-full" preserveAspectRatio="none">
              <pattern id="shield-lines" x="0" y="0" width="20" height="6" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="6" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#shield-lines)" />
            </svg>
          </div>
          {shieldDamaged && <div className="absolute inset-0 bg-red-500/20 animate-pulse pointer-events-none" />}
        </div>
      </div>

      {/* Battery System */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <label className="text-green-400 font-semibold flex items-center gap-2">
            <span className={`${batteryLow ? "animate-pulse" : ""}`}>🔋</span>
            BATTERY
          </label>
          <span className={`font-bold ${battery <= 0 ? "text-red-500" : "text-green-400"}`}>
            {Math.floor(battery)}/{maxBattery}
          </span>
        </div>
        <div className="relative w-full h-6 bg-gray-900 rounded-full overflow-hidden border-2 border-green-500/50">
          <div
            className={`h-full bg-gradient-to-r ${getBatteryColor()} transition-all duration-500 flex items-center justify-center text-xs font-bold text-white shadow-lg`}
            style={{ width: `${Math.max(0, batteryPercentage)}%` }}
          >
            {batteryPercentage > 10 && (
              <span className={batteryLow ? "animate-pulse" : ""}>{Math.floor(batteryPercentage)}%</span>
            )}
          </div>
          <div className="absolute inset-0 opacity-30 pointer-events-none">
            <svg className="w-full h-full" preserveAspectRatio="none">
              <pattern id="battery-lines" x="0" y="0" width="20" height="6" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="6" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#battery-lines)" />
            </svg>
          </div>
          {batteryLow && <div className="absolute inset-0 bg-red-500/20 animate-pulse pointer-events-none" />}
        </div>
      </div>

      {/* Status Indicators */}
      <div className="flex gap-2 text-xs">
        {shield > 0 && (
          <div className="flex items-center gap-1 px-2 py-1 bg-cyan-500/20 border border-cyan-400 rounded">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
            <span className="text-cyan-300">ACTIVE</span>
          </div>
        )}
        {battery > 0 && (
          <div className="flex items-center gap-1 px-2 py-1 bg-green-500/20 border border-green-400 rounded">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span className="text-green-300">POWERED</span>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  )
}
