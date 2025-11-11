"use client"

type SoundType = "click" | "success" | "win" | "level-up"

const createAudioContext = () => {
  if (typeof window === "undefined") return null

  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    return audioContext
  } catch (e) {
    console.warn("AudioContext not supported")
    return null
  }
}

export const playSoundEffect = (type: SoundType) => {
  const context = createAudioContext()
  if (!context) return

  try {
    const now = context.currentTime
    const osc = context.createOscillator()
    const gain = context.createGain()

    osc.connect(gain)
    gain.connect(context.destination)

    switch (type) {
      case "click":
        osc.frequency.setValueAtTime(400, now)
        osc.frequency.exponentialRampToValueAtTime(200, now + 0.1)
        gain.gain.setValueAtTime(0.1, now)
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1)
        osc.start(now)
        osc.stop(now + 0.1)
        break

      case "success":
        osc.frequency.setValueAtTime(500, now)
        osc.frequency.setValueAtTime(600, now + 0.1)
        osc.frequency.setValueAtTime(700, now + 0.2)
        gain.gain.setValueAtTime(0.15, now)
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3)
        osc.start(now)
        osc.stop(now + 0.3)
        break

      case "win":
        const frequencies = [523, 659, 784, 1047] // C5, E5, G5, C6
        for (let i = 0; i < frequencies.length; i++) {
          const osc2 = context.createOscillator()
          const gain2 = context.createGain()
          osc2.connect(gain2)
          gain2.connect(context.destination)

          osc2.frequency.setValueAtTime(frequencies[i], now + i * 0.1)
          gain2.gain.setValueAtTime(0.1, now + i * 0.1)
          gain2.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 0.3)
          osc2.start(now + i * 0.1)
          osc2.stop(now + i * 0.1 + 0.3)
        }
        break

      case "level-up":
        osc.frequency.setValueAtTime(300, now)
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.5)
        gain.gain.setValueAtTime(0.2, now)
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5)
        osc.start(now)
        osc.stop(now + 0.5)
        break
    }
  } catch {
    console.error("Sound effect error:")
  }
}
