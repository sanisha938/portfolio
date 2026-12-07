import { useState } from 'react'
import FadeIn from '../components/FadeIn'
import AnimatedText from '../components/AnimatedText'
import ContactButton from '../components/ContactButton'
import ExperienceBook from './ExperienceSection'

const ABOUT_TEXT =
  "I'm a software engineer at BCG X, building full-stack features and agentic AI use cases with the Model Context Protocol. From backends and APIs to React frontends and cloud, i love shipping products that stand out. Let's build something incredible together!"

export default function AboutSection() {
  const [bookOpen, setBookOpen] = useState(false)

  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20"
      style={{ overflowX: 'clip' }}
    >
      {/* Video background */}
      <video
        className="absolute inset-0 z-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_074625_a81f018a-956b-43fb-9aee-4d1508e30e6a.mp4"
      />
      {/* Dark overlay for text legibility */}
      <div className="absolute inset-0 z-0 bg-[#0C0C0C]/50" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2
            className="text-center font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            <span className="hero-heading">About Me</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.1} y={20}>
          <ContactButton variant="text" />
        </FadeIn>

        <AnimatedText
          text={ABOUT_TEXT}
          className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
        />

        {/* Interactive experience book */}
        <div
          id="experience"
          className="mt-4 flex w-full scroll-mt-24 justify-center sm:mt-8"
        >
          <ExperienceBook open={bookOpen} onOpenChange={setBookOpen} />
        </div>
      </div>
    </section>
  )
}
