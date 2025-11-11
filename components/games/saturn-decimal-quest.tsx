"use client"

import { useState, useEffect, useRef } from "react"
import { playSoundEffect } from "@/lib/sound-effects"
import { createConfetti } from "@/lib/confetti"

import CatchTheComet from "@/components/games/catch-the-comet";
import { addStars, addMoonFraction, unlockMoonMini, getMoonProgress } from "@/lib/storage";

interface Moon {
  id: number
  name: string
  difficulty: "easy" | "medium" | "hard"
  color: string
}

interface FractionProblem {
  numerator: number
  denominator: number
  decimal: number
}

interface AstroMessage {
  text: string
  show: boolean
}

// Use the exact sets described by the design
const fractionDatabase: Record<string, FractionProblem[]> = {
  easy: [
    { numerator: 1, denominator: 2, decimal: 0.5 },
    { numerator: 1, denominator: 4, decimal: 0.25 },
    { numerator: 3, denominator: 4, decimal: 0.75 },
    { numerator: 1, denominator: 3, decimal: 0.333 },
  ],
  medium: [
    { numerator: 1, denominator: 5, decimal: 0.2 },
    { numerator: 2, denominator: 5, decimal: 0.4 },
    { numerator: 3, denominator: 5, decimal: 0.6 },
    { numerator: 4, denominator: 5, decimal: 0.8 },
    { numerator: 1, denominator: 10, decimal: 0.1 },
    { numerator: 3, denominator: 10, decimal: 0.3 },
    { numerator: 7, denominator: 20, decimal: 0.35 },
    { numerator: 9, denominator: 20, decimal: 0.45 },
  ],
  hard: [
    { numerator: 7, denominator: 8, decimal: 0.875 },
    { numerator: 5, denominator: 8, decimal: 0.625 },
    { numerator: 3, denominator: 8, decimal: 0.375 },
    { numerator: 9, denominator: 25, decimal: 0.36 },
    { numerator: 11, denominator: 20, decimal: 0.55 },
    { numerator: 13, denominator: 25, decimal: 0.52 },
    { numerator: 17, denominator: 20, decimal: 0.85 },
    { numerator: 7, denominator: 25, decimal: 0.28 },
  ],
}

const moons: Moon[] = [
  { id: 1, name: "Moon 1", difficulty: "easy", color: "from-blue-500 to-cyan-500" },
  { id: 2, name: "Moon 2", difficulty: "medium", color: "from-purple-500 to-pink-500" },
  { id: 3, name: "Moon 3", difficulty: "hard", color: "from-orange-500 to-red-500" },
]

export default function SaturnDecimalQuest() {
  const [gameState, setGameState] = useState<"start" | "levelSelect" | "playing" | "levelComplete">("start")
  const [selectedMoon, setSelectedMoon] = useState<Moon | null>(null)
  const [currentProblem, setCurrentProblem] = useState<FractionProblem | null>(null)
  const [userInput, setUserInput] = useState("")
  const [score, setScore] = useState(0)
  const [questionsAnswered, setQuestionsAnswered] = useState(0)
  const [astroMessage, setAstroMessage] = useState<AstroMessage>({ text: "", show: false })
  const [decimalStars, setDecimalStars] = useState(0)
  const [showFeedback, setShowFeedback] = useState(false)
  const [feedbackCorrect, setFeedbackCorrect] = useState(false)
  const [fuelPercent, setFuelPercent] = useState(0)
  const [meltCrystal, setMeltCrystal] = useState(false)
  const sparkRef = useRef<HTMLCanvasElement | null>(null)
  const [fuelPulse, setFuelPulse] = useState(false)
  const [showMiniGame, setShowMiniGame] = useState(false)
  const [multipleChoiceOptions, setMultipleChoiceOptions] = useState<number[] | null>(null)
  const [rocketLaunching, setRocketLaunching] = useState(false)
  const [soundOn, setSoundOn] = useState(true)
  const [unlockedParts, setUnlockedParts] = useState<string[]>([])
  const [useAI, setUseAI] = useState(false)
  const [aiLoading, setAiLoading] = useState(false)
  const [aiHint, setAiHint] = useState<string | null>(null)

  useEffect(() => {
    if (gameState === "start") {
      setTimeout(() => {
        speakMessage("Welcome, Space Cadet! Let's help Saturn's moons get fuel by turning fractions into decimals!")
      }, 500)
    }
  }, [gameState])

  useEffect(() => {
    // load moon progress cosmetics
    if (selectedMoon) {
      getMoonProgress(String(selectedMoon.id)).then((m) => {
        if (m && m.unlockedMini) setUnlockedParts((p) => Array.from(new Set([...p, `mini-${selectedMoon.id}`])))
      })
    }
  }, [selectedMoon])

  // small visual pulse when fuel increases
  const prevFuelRef = useRef<number>(fuelPercent)
  useEffect(() => {
    if (fuelPercent > prevFuelRef.current) {
      setFuelPulse(true)
      const t = setTimeout(() => setFuelPulse(false), 450)
      return () => clearTimeout(t)
    }
    prevFuelRef.current = fuelPercent
  }, [fuelPercent])

  // sparkle particle effect when crystal melts
  useEffect(() => {
    if (!meltCrystal) return
    const canvas = sparkRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    const dpr = window.devicePixelRatio || 1
    canvas.width = Math.floor(canvas.clientWidth * dpr)
    canvas.height = Math.floor(canvas.clientHeight * dpr)

    type Particle = { x: number; y: number; vx: number; vy: number; life: number; size: number; hue: number }
    const particles: Particle[] = []
    for (let i = 0; i < 18; i++) {
      particles.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 40 * dpr,
        y: canvas.height / 2 + (Math.random() - 0.5) * 40 * dpr,
        vx: (Math.random() - 0.5) * 200,
        vy: -Math.random() * 260 - 40,
        life: 1 + Math.random() * 0.6,
        size: 4 + Math.random() * 6,
        hue: 40 + Math.random() * 100,
      })
    }

    let raf = 0
    const start = performance.now()
    function frame(now: number) {
      const t = (now - start) / 1000
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.x += p.vx * 0.016
        p.y += p.vy * 0.016 + 20 * 0.016 * t
        p.vy += 180 * 0.016
        p.life -= 0.016
        if (p.life > 0) {
          ctx.beginPath()
          ctx.fillStyle = `hsla(${p.hue}, 100%, 60%, ${Math.max(0, p.life)})`
          ctx.arc(p.x, p.y, p.size * dpr, 0, Math.PI * 2)
          ctx.fill()
        }
      })
      if (t < 0.9) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [meltCrystal])

  const speakMessage = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.rate = 0.95
        utterance.pitch = 1.05
        window.speechSynthesis.cancel()
        window.speechSynthesis.speak(utterance)
      } catch {
        // ignore TTS errors
      }
    }
    setAstroMessage({ text, show: true })
    setTimeout(() => setAstroMessage({ text: "", show: false }), 3500)
  }

  const play = (type: Parameters<typeof playSoundEffect>[0]) => {
    if (!soundOn) return
    playSoundEffect(type)
  }

  const handleMoonSelect = (moon: Moon) => {
    setSelectedMoon(moon)
    setGameState("playing")
    setScore(0)
    setQuestionsAnswered(0)
    setUserInput("")
    setFuelPercent(0)
    setDecimalStars(0)
    loadNextProblem(moon.difficulty)
  }

  const loadNextProblem = (difficulty: "easy" | "medium" | "hard") => {
    const problems = [...fractionDatabase[difficulty]]
    // pick a random remaining problem
    const problem = problems[Math.floor(Math.random() * problems.length)]
    setCurrentProblem(problem)

    // prepare multiple-choice for easy
    if (difficulty === "easy") {
      const correct = Number.parseFloat(problem.decimal.toFixed(3))
      const opts = new Set<number>([correct])
      while (opts.size < 4) {
        // generate distractors near the correct value
        const delta = (Math.random() * 0.35 - 0.175)
        const val = Number.parseFloat(Math.max(0, Math.min(0.999, correct + delta)).toFixed(3))
        opts.add(val)
      }
      const arr = Array.from(opts)
      // shuffle
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[arr[i], arr[j]] = [arr[j], arr[i]]
      }
      setMultipleChoiceOptions(arr)
    } else {
      setMultipleChoiceOptions(null)
    }
  }

  const handleChoice = (val: number) => {
    setUserInput(String(val))
    handleSubmit(val)
  }

  const handleSubmit = async (override?: number) => {
    if (!currentProblem) return

    const userDecimal = override !== undefined ? override : Number.parseFloat(userInput)
    if (Number.isNaN(userDecimal)) return

    const expectedDecimal = Number.parseFloat(currentProblem.decimal.toFixed(3))
    const userRounded = Number.parseFloat(userDecimal.toFixed(3))
    const isCorrect = userRounded === expectedDecimal

    if (isCorrect) {
      play("success")
      setScore((s) => s + 1)
      const newStars = decimalStars + 1
      setDecimalStars(newStars)

      // persist star to global progress
      try {
        await addStars(1)
        if (selectedMoon) await addMoonFraction(String(selectedMoon.id), `${currentProblem.numerator}/${currentProblem.denominator}`, 1)
      } catch {
        // ignore storage errors
      }

      // animate fuel & crystal
      setMeltCrystal(true)
      setTimeout(() => setMeltCrystal(false), 800)
      setFuelPercent((p) => Math.min(100, p + Math.round(100 / Math.max(4, getLevelQuestions()))))

      // when unlocking mini-game
      if (newStars % 5 === 0) {
        speakMessage("Amazing! You've earned " + newStars + " Decimal Stars! You unlocked a special mini-game!")
        setTimeout(async () => {
          setShowMiniGame(true)
          if (selectedMoon) {
            await unlockMoonMini(String(selectedMoon.id))
            setUnlockedParts((p) => Array.from(new Set([...p, `mini-${selectedMoon.id}`])))
          }
        }, 800)
      } else {
        speakMessage(`Perfect! You just made ${userRounded} fuel for the rocket!`)
      }

      setFeedbackCorrect(true)
    } else {
      play("click")
      speakMessage(`Oops! Try dividing ${currentProblem.numerator} by ${currentProblem.denominator} again!`)
      setFeedbackCorrect(false)
    }

    setShowFeedback(true)
    setUserInput("")
    setQuestionsAnswered((q) => q + 1)

    // Next / complete handling
    if (questionsAnswered + 1 >= getLevelQuestions()) {
      // level complete
      setTimeout(() => {
        play("win")
        createConfetti()
        speakMessage("You did it, Space Cadet! The rocket's fueled and ready for orbit!")
        setRocketLaunching(true)
        setTimeout(() => setGameState("levelComplete"), 1200)
      }, 800)
    } else {
      setTimeout(() => {
        setShowFeedback(false)
        loadNextProblem(selectedMoon!.difficulty)
      }, 900)
    }
  }

  const getLevelQuestions = () => {
    if (!selectedMoon) return 10
    const list = fractionDatabase[selectedMoon.difficulty]
    return list.length
  }

  const requestHint = async () => {
    if (!currentProblem) return
    setAiLoading(true)
    try {
      const res = await fetch('/api/openai-generate', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ action: 'hint', numerator: currentProblem.numerator, denominator: currentProblem.denominator })
      })
      const j = await res.json()
      setAiHint(j.hint || (j.raw || 'Try dividing the numerator by the denominator.'))
      if (j.hint) speakMessage(j.hint)
    } catch (e) {
      setAiHint('Try dividing the top number by the bottom one.')
    } finally {
      setAiLoading(false)
    }
  }

  const requestMoreProblems = async () => {
    setAiLoading(true)
    try {
      const res = await fetch('/api/openai-generate', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ action: 'generateProblems', difficulty: selectedMoon?.difficulty || 'easy', count: 8 })
      })
      const j = await res.json()
      if (j.problems) {
        // merge into fractionDatabase dynamically for session only
        const key = selectedMoon?.difficulty || 'easy'
        fractionDatabase[key] = [...fractionDatabase[key], ...j.problems.map((p: any) => ({ numerator: p.numerator, denominator: p.denominator, decimal: Number(p.decimal) }))]
        speakMessage('More problems added to your moon!')
      }
    } catch (e) {
      speakMessage('Could not fetch more problems. Using local generator.')
    } finally {
      setAiLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black overflow-hidden relative">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 to-black" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* START SCREEN */}
        {gameState === "start" && (
          <div className="flex flex-col items-center justify-center min-h-screen gap-12 px-6">
            <div className="absolute top-6 right-6 flex items-center gap-3">
              <button onClick={() => setSoundOn((s) => !s)} className="px-3 py-2 rounded-full bg-white/10 text-white">{soundOn ? "🔊" : "🔈"}</button>
            </div>

            <div className="text-center">
              <h1
                className="text-7xl md:text-8xl font-black mb-6"
                style={{
                  background: "linear-gradient(180deg, #00d9ff 0%, #ff9d00 50%, #ff6b00 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Saturn Decimal Quest
              </h1>
              <p className="text-xl text-cyan-300 mb-8">Help aliens refuel their rockets with decimal fuel!</p>
            </div>

            {/* Astro Robot */}
            <div className="text-8xl animate-bounce">🤖</div>

            <div className="max-w-md bg-blue-900/40 border-2 border-cyan-400 rounded-xl p-6 text-center">
              <p className="text-cyan-300 text-lg font-semibold">{astroMessage.text || "Astro is ready to help!"}</p>
            </div>

            <button
              onClick={() => setGameState("levelSelect")}
              className="px-12 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xl rounded-full transition-all transform hover:scale-105 shadow-lg shadow-cyan-500/50"
            >
              Start Your Quest →
            </button>
          </div>
        )}

        {/* LEVEL SELECT */}
        {gameState === "levelSelect" && (
          <div className="flex flex-col items-center justify-center min-h-screen gap-12 px-6">
            <h2 className="text-5xl font-black text-cyan-400">Choose Your Moon</h2>

            <div className="flex flex-col md:flex-row gap-8">
              {moons.map((moon) => (
                <div key={moon.id} className="text-center">
                  <button
                    onClick={() => handleMoonSelect(moon)}
                    className={`relative w-40 h-40 rounded-full bg-gradient-to-br ${moon.color} hover:shadow-2xl hover:shadow-cyan-400/50 transition-all transform hover:scale-110 shadow-lg border-4 border-white/30 flex items-center justify-center`}
                  >
                    <div
                      className="absolute inset-0 rounded-full border-4 border-white/50 animate-spin"
                      style={{ animationDuration: "5s" }}
                    />
                    {/* small orbiting rocket */}
                    <div className="absolute -top-4 right-6 animate-pulse">🚀</div>

                    <span className="text-6xl">🌙</span>
                  </button>
                  <p className="mt-4 font-bold text-white">{moon.difficulty === "easy" ? "Easy" : moon.difficulty === "medium" ? "Medium" : "Hard"}</p>
                  <p className="text-cyan-300 text-sm">
                    {moon.difficulty === "easy"
                      ? "Simple fractions"
                      : moon.difficulty === "medium"
                      ? "Denominators 5, 10, 20"
                      : "Advanced fractions"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GAMEPLAY */}
        {gameState === "playing" && currentProblem && (
          <div className="flex flex-col items-center justify-center min-h-screen gap-8 px-6 py-12">
            {/* Progress */}
            <div className="w-full max-w-md">
              <div className="flex justify-between mb-2">
                <span className="text-cyan-300 font-bold">{questionsAnswered}/{getLevelQuestions()}</span>
                <span className="text-yellow-400 font-bold">⭐ {decimalStars}</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(questionsAnswered / getLevelQuestions()) * 100}%` }}
                />
              </div>
            </div>

            {/* Fraction Crystal + Fuel */}
            <div className="text-center">
              <div className="relative">
                <canvas ref={sparkRef} className="pointer-events-none absolute inset-0 w-40 h-40 mx-auto" style={{ left: 0, right: 0, margin: '0 auto', top: -8 }} />
                <div className={`text-9xl mb-4 transition-all ${meltCrystal ? "opacity-0 scale-75" : "opacity-100 scale-100"}`} style={{ transitionDuration: "600ms" }}>
                  💎
                </div>
              </div>

              <div className="text-6xl font-black text-cyan-300 mb-4">
                {currentProblem.numerator}/{currentProblem.denominator}
              </div>

              <div className="w-80 mx-auto bg-gray-900 rounded-xl p-3 mb-2">
                <div className="relative bg-black h-5 rounded-full overflow-hidden border border-white/10">
                  <div
                    className={`absolute left-0 top-0 h-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all ${fuelPulse ? 'ring-4 ring-yellow-300/30 scale-105' : ''}`}
                    style={{ width: `${fuelPercent}%`, transitionDuration: '500ms' }}
                  />
                </div>
                <div className="text-xs text-white/60 mt-2">Fuel: {fuelPercent}%</div>
              </div>

              <p className="text-xl text-cyan-300">Convert to Decimal</p>
            </div>

            {/* Input Area or Multiple Choice */}
            <div className="bg-blue-900/40 border-2 border-cyan-400 rounded-xl p-8 w-full max-w-md">
              {multipleChoiceOptions ? (
                <div className="grid grid-cols-2 gap-4">
                  {multipleChoiceOptions.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleChoice(opt)}
                      className="px-4 py-3 bg-black border-2 border-cyan-400 rounded-lg text-white text-xl font-bold hover:scale-105 transition-transform"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ) : (
                <input
                  type="number"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSubmit()}
                  placeholder="Enter decimal (e.g., 0.5)"
                  className="w-full px-4 py-3 bg-black border-2 border-cyan-400 rounded-lg text-white text-xl text-center font-bold focus:outline-none focus:border-cyan-300"
                  step="0.001"
                />
              )}
            </div>

            {/* Feedback */}
            {showFeedback && (
              <div
                className={`text-center p-6 rounded-lg border-2 animate-fade-in ${
                  feedbackCorrect ? "bg-green-900/40 border-green-400" : "bg-red-900/40 border-red-400"
                }`}
              >
                <p className={feedbackCorrect ? "text-green-300 text-xl font-bold" : "text-red-300 text-xl font-bold"}>
                  {feedbackCorrect ? "🎉 Correct!" : "❌ Try Again!"}
                </p>
              </div>
            )}

            {/* Submit Button (for text input) */}
            {!multipleChoiceOptions && (
              <button
                onClick={() => handleSubmit()}
                disabled={!userInput.trim()}
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-full transition-all"
              >
                Submit Answer
              </button>
            )}

            {/* Astro Message */}
            {astroMessage.show && (
              <div className="max-w-md bg-blue-900/60 border-2 border-cyan-400 rounded-xl p-4 text-center">
                <p className="text-cyan-300 text-sm">{astroMessage.text}</p>
              </div>
            )}

            <div className="flex gap-3 mt-2">
              <button onClick={() => requestHint()} className="px-4 py-2 bg-white/10 rounded-md text-white disabled:opacity-50" disabled={!currentProblem || aiLoading}>
                {aiLoading ? '...' : 'Hint'}
              </button>
              <button onClick={() => requestMoreProblems()} className="px-4 py-2 bg-white/10 rounded-md text-white">
                More Problems
              </button>
              <label className="flex items-center gap-2 text-sm text-white">
                <input type="checkbox" checked={useAI} onChange={(e) => setUseAI(e.target.checked)} /> Use AI hints
              </label>
            </div>

            {aiHint && <div className="mt-2 text-sm text-yellow-200">Hint: {aiHint}</div>}
          </div>
        )}

        {/* LEVEL COMPLETE */}
        {gameState === "levelComplete" && (
          <div className="flex flex-col items-center justify-center min-h-screen gap-8 px-6">
            <div className={`text-9xl ${rocketLaunching ? "-translate-y-40 scale-150" : ""} transition-transform duration-1000`}>🚀</div>
            <h2 className="text-5xl font-black text-cyan-400 text-center">Level Complete!</h2>
            <p className="text-3xl font-bold text-white">Score: {score}/{getLevelQuestions()}</p>
            <p className="text-2xl text-yellow-400">Decimal Stars Earned: {decimalStars} ⭐</p>
            <div className="mt-2 text-sm text-white/70">Unlocked Parts: {unlockedParts.join(", ") || "None yet"}</div>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setGameState("levelSelect")
                  setSelectedMoon(null)
                  setRocketLaunching(false)
                }}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xl rounded-full transition-all"
              >
                Choose Another Moon
              </button>

              <button
                onClick={() => {
                  setShowMiniGame(true)
                }}
                className="px-8 py-4 bg-yellow-500 hover:bg-yellow-400 text-black font-bold text-xl rounded-full transition-all"
              >
                Play Catch the Comet
              </button>
            </div>
          </div>
        )}

        {/* Mini-game Modal */}
        {showMiniGame && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-6">
            <div className="bg-black rounded-xl border border-cyan-700 p-6 w-full max-w-3xl">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-cyan-300">Catch the Comet</h3>
                <button
                  onClick={() => setShowMiniGame(false)}
                  className="px-3 py-1 bg-white/10 rounded-md text-white"
                >
                  Close
                </button>
              </div>
              <CatchTheComet onEarn={async (count: number) => {
                setDecimalStars((s) => s + count)
                try { await addStars(count) } catch {}
              }} />
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
