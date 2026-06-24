import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

type SunriseProps = {
  className?: string
}

const HORIZON = 'clamp(260px, 34vw, 480px)'

export default function Sunrise({ className = '' }: SunriseProps) {
  const ref = useRef<HTMLDivElement>(null)

  // Drive the sunrise by how far the section has scrolled into view.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  })

  // Sun rises from below the horizon (160%) to a resting semicircle (50%).
  const y = useTransform(scrollYProgress, [0, 1], ['160%', '50%'])
  const sunOpacity = useTransform(scrollYProgress, [0, 0.25], [0, 1])
  // Rays and the section-wide ambient glow intensify as the sun climbs.
  const raysOpacity = useTransform(scrollYProgress, [0.1, 0.75], [0, 1])
  const ambientOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.9])

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Ambient warm glow filling the whole section */}
      <motion.div
        className="absolute inset-0"
        style={{
          opacity: ambientOpacity,
          background:
            'radial-gradient(130% 90% at 50% 0%, rgba(255,170,80,0.55) 0%, rgba(255,200,120,0.30) 28%, rgba(255,233,200,0.12) 52%, rgba(255,255,255,0) 74%)',
        }}
      />

      {/* Sky box clipped at the horizon: holds the rays + semicircle sun */}
      <div
        className="absolute inset-x-0 top-0 overflow-hidden"
        style={{ height: HORIZON }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,168,76,0.5) 0%, rgba(255,205,128,0.3) 30%, rgba(255,238,201,0.12) 55%, rgba(255,255,255,0) 80%)',
          }}
        />

        {/* Dramatic rays radiating from the horizon */}
        <motion.div
          className="absolute left-1/2"
          style={{ bottom: 0, x: '-50%', y: '50%', opacity: raysOpacity }}
        >
          <div className="sun-rays" />
        </motion.div>

        {/* Rising sun, clipped to a semicircle at the horizon */}
        <motion.div
          className="absolute left-1/2"
          style={{ bottom: 0, x: '-50%', y, opacity: sunOpacity }}
        >
          <div className="sun" />
        </motion.div>
      </div>
    </div>
  )
}
