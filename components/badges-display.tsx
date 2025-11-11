"use client"

interface BadgesDisplayProps {
  badges: string[]
}

const badgeInfo = {
  "quick-learner": { emoji: "🚀", label: "Quick Learner", description: "Completed 5 lessons" },
  "star-student": { emoji: "⭐", label: "Star Student", description: "Completed 10 lessons" },
  "math-master": { emoji: "🔢", label: "Math Master", description: "Completed all math lessons" },
  "word-wizard": { emoji: "📖", label: "Word Wizard", description: "Completed all English lessons" },
}

export default function BadgesDisplay({ badges }: BadgesDisplayProps) {
  return (
    <div className="bg-black/80 backdrop-blur-sm border-2 border-purple-400 rounded-2xl p-6 max-w-2xl mx-auto my-8">
      <h2 className="text-2xl font-bold text-white mb-4">Your Badges</h2>

      {badges.length === 0 ? (
        <p className="text-gray-400">Keep learning to earn badges!</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map((badgeId) => {
            const badge = badgeInfo[badgeId as keyof typeof badgeInfo]
            return (
              <div
                key={badgeId}
                className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg p-4 text-center hover:scale-105 transition-all"
              >
                <div className="text-3xl mb-2">{badge?.emoji}</div>
                <p className="text-white font-bold text-sm">{badge?.label}</p>
                <p className="text-xs text-gray-200">{badge?.description}</p>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
