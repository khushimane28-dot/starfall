// Utility functions for games

export function generateFraction() {
  const numerators = [1, 2, 3, 4, 5, 6, 7, 8]
  const denominators = [2, 4, 5, 8, 10]

  const num = numerators[Math.floor(Math.random() * numerators.length)]
  const den = denominators[Math.floor(Math.random() * denominators.length)]

  return { numerator: num, denominator: den }
}

export function fractionToDecimal(numerator: number, denominator: number): number {
  return Math.round((numerator / denominator) * 100) / 100
}

export function isAnswerCorrect(answer: number, target: number, tolerance = 0.05): boolean {
  return Math.abs(answer - target) <= tolerance
}

export function generateRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function formatScore(score: number): string {
  return score.toString().padStart(3, "0")
}

export function saveGameScore(gameId: string, score: number, stars = 0) {
  const key = `game_score_${gameId}`
  const existing = localStorage.getItem(key)
  const data = existing ? JSON.parse(existing) : { scores: [], totalStars: 0, bestTime: Number.POSITIVE_INFINITY }

  data.scores.push({ score, timestamp: Date.now() })
  data.totalStars += stars
  data.highScore = Math.max(data.scores.map((s: any) => s.score))

  localStorage.setItem(key, JSON.stringify(data))
  return data
}

export function getGameHighScore(gameId: string): number {
  const key = `game_score_${gameId}`
  const data = localStorage.getItem(key)
  if (!data) return 0

  const parsed = JSON.parse(data)
  return Math.max(...parsed.scores.map((s: any) => s.score), 0)
}

export function getAllGameStats() {
  const gameIds = ["saturn-station", "average-racers", "pizza-pandemonium", "slingshot-symmetry", "you-vs-goalie"]
  const stats: any = {}

  gameIds.forEach((gameId) => {
    const key = `game_score_${gameId}`
    const data = localStorage.getItem(key)
    if (data) {
      const parsed = JSON.parse(data)
      stats[gameId] = {
        highScore: Math.max(...parsed.scores.map((s: any) => s.score), 0),
        totalPlays: parsed.scores.length,
        totalStars: parsed.totalStars,
      }
    } else {
      stats[gameId] = { highScore: 0, totalPlays: 0, totalStars: 0 }
    }
  })

  return stats
}
