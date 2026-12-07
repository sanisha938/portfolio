import FadeIn from '../components/FadeIn'
import ContactButton from '../components/ContactButton'
import { mailHref } from '../config'

const NAV_LINKS = ['About', 'Experience', 'Skills', 'Projects', 'Contact']

export default function HeroSection() {
  return (
    <section
      className="relative flex h-screen flex-col"
      style={{ overflowX: 'clip' }}
    >
      {/* Background GIF */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}resources/3d-anisha.gif)`,
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      {/* Dark overlay for text legibility */}
      <div className="absolute inset-0 z-0 bg-[#0C0C0C]/40" />

      {/* Navbar */}
      <FadeIn delay={0} y={-20} as="nav" className="relative z-10">
        <div className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={link === 'Contact' ? mailHref : `#${link.toLowerCase()}`}
              className="text-sm md:text-lg lg:text-[1.4rem] font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70"
            >
              {link}
            </a>
          ))}
        </div>
      </FadeIn>

      {/* Hero heading */}
      <div className="relative z-10 overflow-hidden px-6 md:px-10">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading mt-6 sm:mt-4 md:-mt-5 w-full whitespace-nowrap text-center font-black uppercase leading-none tracking-tight text-[11vw] sm:text-[12vw] md:text-[13vw] lg:text-[14vw]">
            Hi, i&apos;m anisha
          </h1>
        </FadeIn>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 mt-auto flex items-end justify-between px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="max-w-[240px] sm:max-w-[340px] md:max-w-[420px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA]"
            style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2.25rem)' }}
          >
            a full-stack software engineer building agentic ai and products that stand out
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  )
}
