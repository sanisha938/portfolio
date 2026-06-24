import { useMemo } from 'react'

type StarsProps = {
  count?: number
  className?: string
}

export default function Stars({ count = 80, className = '' }: StarsProps) {
  // Generate once so stars keep stable positions across re-renders.
  const stars = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 2.5 + 1, // 1px – 3.5px
        delay: Math.random() * 4, // 0s – 4s
        duration: Math.random() * 3 + 2, // 2s – 5s
      })),
    [count],
  )

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {stars.map((star, i) => (
        <span
          key={i}
          className="star absolute rounded-full bg-white"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            boxShadow: '0 0 6px 1px rgba(255, 255, 255, 0.6)',
            animation: `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}
