import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import LiveProjectButton from '../components/LiveProjectButton'
import Stars from '../components/Stars'
import Comet from '../components/Comet'

type Project = {
  number: string
  category: string
  name: string
  description: string
  tech: string[]
  link?: string
}

const PROJECTS: Project[] = [
  {
    number: '01',
    category: 'React Web App',
    name: 'Personal Finance Tracker',
    description:
      'A user-friendly finance management tool with seamless data synchronization and real-time updates, built on React, Ant Design, and Firebase using react-firebase-hooks.',
    tech: ['React.js', 'Ant Design', 'Firebase'],
  },
  {
    number: '02',
    category: 'AWS IoT',
    name: 'Mobile Patient Monitoring System',
    description:
      'A remote healthcare solution that tracks heart rate and temperature in real-time via IoT sensors, streaming data over a 4G GSM module, with an appointment scheduling app for better patient care.',
    tech: ['AWS IoT', 'IoT Sensors', 'GSM / 4G', 'Mobile App'],
  },
  {
    number: '03',
    category: 'Full-Stack + ML',
    name: 'Bank Loan Approval System',
    description:
      'A full-stack loan prediction platform with integrated ML models (SVM, Decision Tree) for approval classification, an EMI calculator, and automated PDF report generation.',
    tech: ['React', 'Node.js', 'MySQL', 'ML (SVM)'],
  },
]

const CARD_RADIUS = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]'

const PANEL_GRADIENT =
  'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)'

function ProjectCard({
  project,
  index,
  total,
  progress,
}: {
  project: Project
  index: number
  total: number
  progress: ReturnType<typeof useScroll>['scrollYProgress']
}) {
  const targetScale = 1 - (total - 1 - index) * 0.03
  const scale = useTransform(progress, [index / total, 1], [1, targetScale])

  return (
    <div
      className="sticky top-24 md:top-32 flex h-[85vh] items-start justify-center"
      style={{ top: `${index * 28}px` }}
    >
      <motion.div
        style={{ scale, background: '#0C0C0C' }}
        className={`${CARD_RADIUS} w-full max-w-6xl border-2 border-[#D7E2EA] p-4 sm:p-6 md:p-8`}
      >
        {/* Top row */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-2 sm:px-4 pb-4 sm:pb-6">
          <div className="flex items-center gap-4 sm:gap-6">
            <span
              className="font-black leading-none text-[#D7E2EA]"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col gap-1">
              <span className="text-xs sm:text-sm font-light uppercase tracking-widest text-[#D7E2EA]/60">
                {project.category}
              </span>
              <h3
                className="font-medium uppercase text-[#D7E2EA]"
                style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
              >
                {project.name}
              </h3>
            </div>
          </div>
          <LiveProjectButton href={project.link} />
        </div>

        {/* Bottom row: description + accent panel */}
        <div className="flex flex-col gap-3 sm:gap-4 md:flex-row">
          {/* Description + tech tags */}
          <div
            className={`${CARD_RADIUS} flex w-full flex-col justify-between gap-6 border border-[#D7E2EA]/15 p-6 sm:p-8 md:w-3/5`}
          >
            <p
              className="font-light leading-relaxed text-[#D7E2EA]/80"
              style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.35rem)' }}
            >
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[#D7E2EA]/30 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium uppercase tracking-wider text-[#D7E2EA]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Gradient accent panel */}
          <div
            className={`${CARD_RADIUS} relative flex w-full items-end overflow-hidden p-6 sm:p-8 md:w-2/5`}
            style={{
              background: PANEL_GRADIENT,
              minHeight: 'clamp(180px, 24vw, 320px)',
            }}
          >
            <span
              className="absolute -right-4 -top-10 select-none font-black leading-none text-white/15"
              style={{ fontSize: 'clamp(8rem, 22vw, 18rem)' }}
            >
              {project.number}
            </span>
            <div className="relative z-10 flex items-center gap-2 text-white">
              <span className="font-medium uppercase tracking-widest">
                {project.category}
              </span>
              <ArrowUpRight className="h-5 w-5" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function ProjectsSection() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section
      ref={containerRef}
      id="projects"
      className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
      style={{ background: '#0C0C0C', overflowX: 'clip' }}
    >
      {/* Twinkling starfield across the whole section */}
      <Stars count={90} className="z-0" />

      {/* Comet pinned to the viewport so it streaks corner-to-corner
          while the section is scrolled through */}
      <div
        className="pointer-events-none sticky top-0 z-0 h-screen w-full overflow-hidden"
        style={{ marginBottom: '-100vh' }}
      >
        <Comet />
      </div>

      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading relative z-10 mb-16 sm:mb-20 md:mb-28 text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      <div className="relative z-10">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={i}
            total={PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  )
}
