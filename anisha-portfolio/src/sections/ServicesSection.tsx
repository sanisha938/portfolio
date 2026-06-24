import FadeIn from '../components/FadeIn'
import Sunrise from '../components/Sunrise'

const SERVICES = [
  {
    number: '01',
    name: 'Full-Stack Development',
    description:
      'Building and shipping end-to-end features across React, Angular, Node.js, and Django — from database schema to polished UI.',
  },
  {
    number: '02',
    name: 'Agentic AI & MCP',
    description:
      'Designing context-aware applications and agentic AI use cases using the Model Context Protocol (MCP) across multiple products.',
  },
  {
    number: '03',
    name: 'Backend & APIs',
    description:
      'Designing robust services and APIs with FastAPI, GraphQL, and Python — automating workflows and accelerating integrations.',
  },
  {
    number: '04',
    name: 'Cloud & DevOps',
    description:
      'Deploying and scaling on AWS (S3, Lambda, EC2) and GCP, containerizing with Docker for reliable, reproducible infrastructure.',
  },
  {
    number: '05',
    name: 'Databases',
    description:
      'Modeling and querying data across MySQL, Postgres, and MongoDB to keep applications fast, consistent, and dependable.',
  },
]

export default function ServicesSection() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
      style={{ background: '#FFFFFF' }}
    >
      {/* Sunrise animation behind the heading */}
      <Sunrise className="z-0" />

      <h2
        className="relative z-10 mb-16 sm:mb-20 md:mb-28 text-center font-black uppercase"
        style={{ color: '#0C0C0C', fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        What I Do
      </h2>

      <div className="relative z-10 mx-auto max-w-5xl">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={30}>
            <div
              className="flex items-center gap-6 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12"
              style={{
                borderBottom: '1px solid rgba(12, 12, 12, 0.15)',
                ...(i === 0
                  ? { borderTop: '1px solid rgba(12, 12, 12, 0.15)' }
                  : {}),
              }}
            >
              <span
                className="font-black leading-none"
                style={{
                  color: '#0C0C0C',
                  fontSize: 'clamp(3rem, 10vw, 140px)',
                }}
              >
                {service.number}
              </span>
              <div className="flex flex-col gap-2 sm:gap-3">
                <h3
                  className="font-medium uppercase"
                  style={{
                    color: '#0C0C0C',
                    fontSize: 'clamp(1rem, 2.2vw, 2.1rem)',
                  }}
                >
                  {service.name}
                </h3>
                <p
                  className="max-w-2xl font-light leading-relaxed"
                  style={{
                    color: '#0C0C0C',
                    opacity: 0.6,
                    fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                  }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
