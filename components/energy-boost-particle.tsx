"use client"

export default function EnergyBoostParticle() {
  return (
    <div className="fixed inset-0 pointer-events-none z-30">
      {/* Energy burst particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-green-400 rounded-full"
          style={{
            left: "50%",
            top: "50%",
            animation: `burst ${0.8 + Math.random() * 0.4}s ease-out forwards`,
            animationDelay: `${i * 0.05}s`,
          }}
        />
      ))}

      <style jsx>{`
        @keyframes burst {
          0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(
              calc(-50% + ${Math.cos((Math.PI * 2 * Math.random()) as any) * 100}px),
              calc(-50% + ${Math.sin((Math.PI * 2 * Math.random()) as any) * 100}px)
            ) scale(0);
          }
        }
      `}</style>
    </div>
  )
}
