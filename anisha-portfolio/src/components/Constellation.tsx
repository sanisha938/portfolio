import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Stars from './Stars'

// Points (in a 1000x600 viewBox) forming the constellation, connected in order.
const POINTS: [number, number][] = [
  [90, 430],
  [240, 300],
  [380, 380],
  [520, 210],
  [660, 320],
  [790, 170],
  [910, 280],
]

const PATH = POINTS.map(
  ([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`,
).join(' ')

type ConstellationProps = {
  className?: string
}

export default function Constellation({ className = '' }: ConstellationProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Faint ambient starfield */}
      <div className="opacity-50">
        <Stars count={70} />
      </div>

      {/* Constellation: lines draw in, stars pop on as the section enters view */}
      <svg
        className="h-full w-full"
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
      >
        <motion.path
          d={PATH}
          fill="none"
          stroke="rgba(215, 226, 234, 0.5)"
          strokeWidth={1.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 2.4, ease: 'easeInOut' }}
          style={{ filter: 'drop-shadow(0 0 4px rgba(215, 226, 234, 0.55))' }}
        />

        {POINTS.map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r={i % 3 === 0 ? 5 : 3.2}
            fill="#ffffff"
            initial={{ opacity: 0, scale: 0 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.18 * i, ease: 'backOut' }}
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'center',
              filter: 'drop-shadow(0 0 6px rgba(215, 226, 234, 0.9))',
            }}
          />
        ))}
      </svg>
    </div>
  )
}
