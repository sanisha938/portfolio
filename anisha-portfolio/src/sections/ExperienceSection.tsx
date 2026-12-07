import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'

type Experience = {
  company: string
  role: string
  location: string
  period: string
  points: string[]
}

const EXPERIENCES: Experience[] = [
  {
    company: 'Boston Consulting Group (BCG X)',
    role: 'SDE-1 : Junior Delivery AI Software Engineer',
    location: 'Bengaluru, India',
    period: 'Jul 2025 — Present',
    points: [
      'Built and shipped full-stack features in a fast-paced development environment.',
      'Worked on agentic AI use cases using the Model Context Protocol (MCP) for context-aware applications across multiple products.',
    ],
  },
  {
    company: 'Instafiling',
    role: 'Product Intern',
    location: 'Bengaluru, India',
    period: 'Jan 2025 — May 2025',
    points: [
      'Contributed as a full-stack developer on a MEAN-stack web platform and mobile app for automating business compliance workflows.',
      'Automated backend processes using Python, improving efficiency and reducing manual effort.',
      'Documented APIs to streamline integrations and accelerate developer onboarding.',
      'Collaborated cross-functionally on debugging, feature deployment, and agile cycles.',
    ],
  },
  {
    company: 'Freelance',
    role: 'Technical Content Writer',
    location: 'Remote',
    period: 'Freelance',
    points: [
      'Authored in-depth technical articles, tutorials, and documentation, translating complex software concepts into accessible, developer-friendly content.',
    ],
  },
]

const PARCHMENT = 'linear-gradient(180deg, #f8f1de 0%, #efe3c6 100%)'
const COVER_BG = 'linear-gradient(135deg, #1c1230 0%, #3a2350 55%, #7621b0 100%)'

function ParchEntry({ exp, num }: { exp: Experience; num: string }) {
  return (
    <div className="flex h-full flex-col p-8 sm:p-10">
      <div className="flex flex-col gap-0.5">
        <h3
          className="font-semibold uppercase tracking-wide text-[#3a2c14]"
          style={{ fontSize: 'clamp(0.75rem, 1.1vw, 1rem)' }}
        >
          {exp.role}
        </h3>
        <span
          className="font-medium uppercase tracking-wide text-[#7a5c2e]"
          style={{ fontSize: 'clamp(0.8rem, 1.2vw, 1rem)' }}
        >
          {exp.company}
        </span>
        <span className="text-[0.65rem] font-medium uppercase tracking-widest text-[#9a7c44]">
          {exp.period} · {exp.location}
        </span>
      </div>
      <ul className="mt-4 flex flex-col gap-2">
        {exp.points.map((point) => (
          <li
            key={point}
            className="flex gap-2 font-light leading-relaxed text-[#4a3a20]"
            style={{ fontSize: 'clamp(0.78rem, 1.1vw, 0.98rem)' }}
          >
            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#a9823f]" />
            {point}
          </li>
        ))}
      </ul>
      <span className="mt-auto pt-4 text-right text-xs font-medium tracking-widest text-[#a9823f]/80">
        {num}
      </span>
    </div>
  )
}

function ClosingPage() {
  return (
    <div className="flex h-full flex-col items-center justify-center p-8 text-center">
      <p className="font-light italic text-[#7a5c2e]" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.4rem)' }}>
        “…and the story
        <br />
        continues.”
      </p>
    </div>
  )
}

// Each leaf has a front (right page) and back (left page).
const LEAVES = [
  {
    front: <ParchEntry exp={EXPERIENCES[0]} num="01" />,
    back: <ParchEntry exp={EXPERIENCES[1]} num="02" />,
  },
  {
    front: <ParchEntry exp={EXPERIENCES[2]} num="03" />,
    back: <ClosingPage />,
  },
]

type ExperienceBookProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function ExperienceBook({
  open,
  onOpenChange,
}: ExperienceBookProps) {
  // current = number of leaves flipped (0 .. LEAVES.length)
  const [current, setCurrent] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sectionRef, { amount: 0.4 })

  const next = () => setCurrent((c) => Math.min(LEAVES.length, c + 1))
  const prev = () => setCurrent((c) => Math.max(0, c - 1))

  // Close the book (and reset to the first page) when the section scrolls away.
  useEffect(() => {
    if (!inView) {
      onOpenChange(false)
      setCurrent(0)
    }
  }, [inView, onOpenChange])

  return (
    <div
      ref={sectionRef}
      className="relative w-full overflow-hidden rounded-[32px] sm:rounded-[44px] px-5 sm:px-8 md:px-10 py-14 sm:py-16 md:py-20"
      style={{
        backgroundImage: `url(${import.meta.env.BASE_URL}resources/libary-back.avif)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 z-0 bg-[#0C0C0C]/70" />

      {/* Book area (desktop) */}
      <div
        className="relative z-10 mx-auto hidden items-center justify-center md:flex"
        style={{
          minHeight: 'clamp(440px, 50vw, 560px)',
          perspective: '1800px',
        }}
      >
        <AnimatePresence mode="wait">
          {!open ? (
            <motion.button
              key="cover"
              onClick={() => onOpenChange(true)}
              aria-label="Open the book"
              initial={{ opacity: 0, y: 30, rotateY: 0 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: -150 }}
              transition={{ duration: 0.7, ease: [0.645, 0.045, 0.355, 1] }}
              className="relative cursor-pointer overflow-hidden rounded-lg border-0"
              style={{
                width: 'min(64vw, 420px)',
                height: 'clamp(440px, 50vw, 560px)',
                background: COVER_BG,
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
                boxShadow: '0 30px 70px -20px rgba(0,0,0,0.8)',
              }}
            >
              {/* Page-edge stripes on the right */}
              <div
                className="absolute right-0 top-0 h-full w-3"
                style={{
                  background:
                    'repeating-linear-gradient(90deg, #d8c9a4 0px, #d8c9a4 1px, #c8b88f 2px, #c8b88f 3px)',
                }}
              />
              {/* Spine accent on the left */}
              <div
                className="absolute left-0 top-0 h-full w-2"
                style={{ background: 'rgba(0,0,0,0.35)' }}
              />
              <div className="flex h-full flex-col items-center justify-center gap-5 p-8 text-center">
                <h3
                  className="font-black uppercase tracking-wide text-[#D7E2EA]"
                  style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
                >
                  My Experience
                </h3>
                <div className="h-px w-16 bg-[#D7E2EA]/40" />
                <span className="text-sm uppercase tracking-widest text-[#D7E2EA]/70">
                  Anisha Sinha
                </span>
                <span className="mt-4 text-[0.7rem] font-light uppercase tracking-[0.3em] text-[#D7E2EA]/50">
                  Click to open
                </span>
              </div>
            </motion.button>
          ) : (
            <motion.div
              key="book"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="flex flex-col items-center"
              style={{ width: 'min(94vw, 1080px)' }}
            >
              <div
                className="flip-book relative w-full"
                style={{ height: 'clamp(440px, 50vw, 560px)' }}
              >
          {/* Front cover board (left) */}
          <div
            className="absolute left-0 top-0 h-full w-1/2 overflow-hidden rounded-l-lg"
            style={{ zIndex: 1, background: COVER_BG }}
          >
            <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
              <span className="text-xs uppercase tracking-[0.3em] text-[#D7E2EA]/60">
                My
              </span>
              <h3
                className="font-black uppercase text-[#D7E2EA]"
                style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
              >
                Experience
              </h3>
              <div className="h-px w-16 bg-[#D7E2EA]/40" />
              <span className="text-sm uppercase tracking-widest text-[#D7E2EA]/70">
                Anisha Sinha
              </span>
            </div>
          </div>

          {/* Back cover board (right) */}
          <div
            className="absolute right-0 top-0 h-full w-1/2 overflow-hidden rounded-r-lg"
            style={{ zIndex: 1, background: COVER_BG }}
          >
            <div className="flex h-full items-center justify-center">
              <span className="text-2xl font-black uppercase tracking-[0.3em] text-[#D7E2EA]/70">
                AS
              </span>
            </div>
          </div>

          {/* Leaves */}
          {LEAVES.map((leaf, i) => {
            const flipped = i < current
            const z = flipped ? i + 10 : LEAVES.length - i + 10
            return (
              <div
                key={i}
                className="flip-leaf rounded-lg"
                style={{
                  transform: flipped ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                  zIndex: z,
                }}
              >
                <div
                  className="flip-face rounded-lg"
                  style={{ background: PARCHMENT }}
                >
                  {leaf.front}
                </div>
                <div
                  className="flip-face flip-face--back rounded-lg"
                  style={{ background: PARCHMENT }}
                >
                  {leaf.back}
                </div>
              </div>
            )
          })}

          {/* Center spine */}
          <div
            className="pointer-events-none absolute left-1/2 top-[2%] bottom-[2%] w-[3px] -translate-x-1/2"
            style={{
              zIndex: 50,
              background:
                'linear-gradient(180deg, rgba(80,50,20,0.15), rgba(80,50,20,0.5) 50%, rgba(80,50,20,0.15))',
            }}
          />

          {/* Click zones: left = back, right = forward */}
          <button
            onClick={prev}
            disabled={current === 0}
            aria-label="Previous page"
            className="absolute left-0 top-0 h-full w-1/2 cursor-pointer border-0 bg-transparent disabled:cursor-default"
            style={{ zIndex: 60 }}
          />
          <button
            onClick={next}
            disabled={current === LEAVES.length}
            aria-label="Next page"
            className="absolute right-0 top-0 h-full w-1/2 cursor-pointer border-0 bg-transparent disabled:cursor-default"
            style={{ zIndex: 60 }}
          />
        </div>

              <p className="mt-6 text-center text-xs font-light uppercase tracking-widest text-[#D7E2EA]/40">
                Click left / right to turn the page
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Stacked list (mobile) */}
      <div className="relative z-10 mx-auto flex max-w-xl flex-col gap-10 md:hidden">
        {EXPERIENCES.map((exp) => (
          <div key={exp.company} className="border-l-2 border-[#D7E2EA]/20 pl-5">
            <h3
              className="font-medium uppercase text-[#D7E2EA]"
              style={{ fontSize: 'clamp(0.8rem, 3.2vw, 1rem)' }}
            >
              {exp.role} · {exp.company}
            </h3>
            <span className="text-xs font-light uppercase tracking-widest text-[#D7E2EA]/60">
              {exp.period} · {exp.location}
            </span>
            <ul className="mt-3 flex flex-col gap-2">
              {exp.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-2.5 text-sm font-light leading-relaxed text-[#D7E2EA]/80"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#D7E2EA]/50" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
