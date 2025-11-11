"use client"

export const createConfetti = (duration = 2000) => {
  if (typeof window === "undefined") return

  const canvas = document.createElement("canvas")
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  canvas.style.position = "fixed"
  canvas.style.top = "0"
  canvas.style.left = "0"
  canvas.style.pointerEvents = "none"
  canvas.style.zIndex = "9999"
  document.body.appendChild(canvas)

  const ctx = canvas.getContext("2d")
  if (!ctx) return

  const confetti = Array.from({ length: 100 }).map(() => ({
    x: Math.random() * canvas.width,
    y: -10,
    vx: (Math.random() - 0.5) * 8,
    vy: Math.random() * 3 + 2,
    rotation: Math.random() * Math.PI,
    rotationVel: (Math.random() - 0.5) * 0.2,
    color: ["#FBBF24", "#3B82F6", "#8B5CF6", "#EC4899", "#10B981"][Math.floor(Math.random() * 5)],
    size: Math.random() * 6 + 4,
  }))

  const startTime = Date.now()

  const animate = () => {
    const elapsed = Date.now() - startTime
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    confetti.forEach((piece) => {
      piece.x += piece.vx
      piece.y += piece.vy
      piece.rotation += piece.rotationVel
      piece.vy += 0.1 // gravity

      ctx.save()
      ctx.translate(piece.x, piece.y)
      ctx.rotate(piece.rotation)
      ctx.fillStyle = piece.color
      ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size)
      ctx.restore()
    })

    if (elapsed < duration) {
      requestAnimationFrame(animate)
    } else {
      document.body.removeChild(canvas)
    }
  }

  animate()
}
