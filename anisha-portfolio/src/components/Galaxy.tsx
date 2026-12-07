import Stars from './Stars'

type GalaxyProps = {
  className?: string
}

export default function Galaxy({ className = '' }: GalaxyProps) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Rotating spiral swirl */}
      <div className="absolute left-1/2 top-1/2 h-[140vmax] w-[140vmax] -translate-x-1/2 -translate-y-1/2">
        <div className="galaxy-swirl" />
      </div>

      {/* Glowing galactic core */}
      <div className="galaxy-core absolute left-1/2 top-1/2 h-[55vmax] w-[55vmax] -translate-x-1/2 -translate-y-1/2" />

      {/* Twinkling stars */}
      <Stars count={120} />
    </div>
  )
}
