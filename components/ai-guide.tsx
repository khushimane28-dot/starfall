"use client"

import { useState } from "react"

interface AIGuideProps {
  subject?: string
}

export default function AIGuide({ subject = "Learning" }: AIGuideProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [message, setMessage] = useState("")

  const tips = {
    math: [
      "Take your time with each problem. There's no rush!",
      "If you get it wrong, try to understand why before moving on.",
      "Practice makes perfect! Keep solving more problems.",
      "Break big numbers into smaller, easier parts.",
      "Draw a picture or diagram if it helps you understand.",
    ],
    english: [
      "Sound out words letter by letter if you're stuck.",
      "Read the sentence again to understand the context.",
      "Look for clues in the other words around it.",
      "Try writing the word, it might help you remember it.",
      "Practice spelling words you find tricky!",
    ],
  }

  const getTips = () => tips[subject as keyof typeof tips] || tips.math

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.9
      utterance.pitch = 1.2
      utterance.volume = 1

      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)

      window.speechSynthesis.speak(utterance)
    }
  }

  const getRandomTip = () => {
    const tips = getTips()
    return tips[Math.floor(Math.random() * tips.length)]
  }

  const handleAskGuide = () => {
    const tip = getRandomTip()
    setMessage(tip)
    speak(tip)
  }

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Guide Character */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center text-4xl transition-all duration-300 transform hover:scale-110 ${
          isOpen ? "bg-yellow-400 shadow-lg" : "bg-yellow-400 hover:bg-yellow-300 shadow-lg"
        }`}
      >
        ✨
      </button>

      {/* Tooltip/Message */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 bg-white rounded-2xl p-4 w-64 shadow-2xl border-4 border-yellow-400 animate-in fade-in slide-in-from-bottom-4">
          {/* Message Display */}
          <p className="text-sm text-black mb-4 leading-relaxed">{message || "Click 'Ask Guide' for helpful tips!"}</p>

          {/* Sound Indicator */}
          {isSpeaking && (
            <div className="flex gap-1 mb-3 justify-center">
              <div className="w-1 h-3 bg-yellow-400 rounded animate-pulse"></div>
              <div className="w-1 h-4 bg-yellow-400 rounded animate-pulse" style={{ animationDelay: "0.1s" }}></div>
              <div className="w-1 h-3 bg-yellow-400 rounded animate-pulse" style={{ animationDelay: "0.2s" }}></div>
            </div>
          )}

          {/* Ask Guide Button */}
          <button
            onClick={handleAskGuide}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-2 rounded-lg transition-all text-sm"
          >
            {isSpeaking ? "Listening..." : "Ask Guide"}
          </button>

          {/* Close Button */}
          <button
            onClick={() => {
              setIsOpen(false)
              window.speechSynthesis.cancel()
            }}
            className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl"
          >
            ×
          </button>
        </div>
      )}
    </div>
  )
}
