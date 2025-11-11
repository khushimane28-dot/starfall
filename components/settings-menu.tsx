"use client"

import { useState, useEffect } from "react"
import { Settings, X } from "lucide-react"
import { getSettings, updateSetting } from "@/lib/settings"

interface SettingsMenuProps {
  onReset?: () => void
  onSettingsChange?: () => void
}

export default function SettingsMenu({ onReset, onSettingsChange }: SettingsMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [bgMusicEnabled, setBgMusicEnabled] = useState(false)
  const [hideGrades, setHideGrades] = useState(false)

  useEffect(() => {
    const settings = getSettings()
    setSoundEnabled(settings.soundEnabled)
    setBgMusicEnabled(settings.bgMusicEnabled)
    setHideGrades(settings.hideGrades)
  }, [])

  const handleSoundToggle = (enabled: boolean) => {
    setSoundEnabled(enabled)
    updateSetting("soundEnabled", enabled)
  }

  const handleBgMusicToggle = (enabled: boolean) => {
    setBgMusicEnabled(enabled)
    updateSetting("bgMusicEnabled", enabled)
  }

  const handleHideGradesToggle = (enabled: boolean) => {
    setHideGrades(enabled)
    updateSetting("hideGrades", enabled)
    onSettingsChange?.()
  }

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all progress? This cannot be undone.")) {
      localStorage.removeItem("starfall_progress")
      onReset?.()
      alert("Progress has been reset!")
    }
  }

  return (
    <>
      {/* Settings Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-4 left-4 z-40 p-3 bg-gray-800 hover:bg-gray-700 text-white rounded-full transition-all"
      >
        <Settings size={24} />
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 border-2 border-purple-400 rounded-2xl p-8 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Settings</h2>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition">
                <X size={24} />
              </button>
            </div>

            {/* Settings Options */}
            <div className="space-y-4 mb-6">
              {/* Sound Toggle */}
              <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                <label className="text-white font-medium">Sound Effects</label>
                <input
                  type="checkbox"
                  checked={soundEnabled}
                  onChange={(e) => handleSoundToggle(e.target.checked)}
                  className="w-5 h-5 cursor-pointer"
                />
              </div>

              {/* Background Music Toggle */}
              <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                <label className="text-white font-medium">Background Music</label>
                <input
                  type="checkbox"
                  checked={bgMusicEnabled}
                  onChange={(e) => handleBgMusicToggle(e.target.checked)}
                  className="w-5 h-5 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                <label className="text-white font-medium">Hide Grades 4&5</label>
                <input
                  type="checkbox"
                  checked={hideGrades}
                  onChange={(e) => handleHideGradesToggle(e.target.checked)}
                  className="w-5 h-5 cursor-pointer"
                />
              </div>
            </div>

            {/* Reset Button */}
            <button
              onClick={handleReset}
              className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-lg transition-all"
            >
              Reset All Progress
            </button>

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="w-full mt-3 bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 rounded-lg transition-all"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}
