import { Mail, Phone, Linkedin, Github } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import ContactButton from '../components/ContactButton'
import { contact, telHref, mailHref } from '../config'

const SOCIALS = [
  { label: 'Email', icon: Mail, href: mailHref },
  { label: 'Phone', icon: Phone, href: telHref },
  { label: 'LinkedIn', icon: Linkedin, href: contact.linkedin },
  { label: 'GitHub', icon: Github, href: contact.github },
]

const NAV_LINKS = ['About', 'Skills', 'Projects']

export default function Footer() {
  return (
    <footer
      id="contact"
      className="px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-8 sm:pb-10"
      style={{ background: '#0C0C0C' }}
    >
      {/* CTA */}
      <FadeIn delay={0} y={40}>
        <div className="flex flex-col items-center gap-10 sm:gap-12 text-center">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 11vw, 150px)' }}
          >
            Let&apos;s work
            <br />
            together
          </h2>
          <ContactButton />
        </div>
      </FadeIn>

      {/* Divider */}
      <div className="my-12 sm:my-16 h-px w-full bg-[#D7E2EA]/15" />

      {/* Bottom row */}
      <FadeIn delay={0.1} y={20}>
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Name + nav */}
          <div className="flex flex-col gap-4 sm:gap-6">
            <span className="text-lg sm:text-xl font-medium uppercase tracking-widest text-[#D7E2EA]">
              Anisha Sinha
            </span>
            <nav className="flex flex-wrap gap-x-6 gap-y-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-sm font-light uppercase tracking-wider text-[#D7E2EA]/70 transition-opacity duration-200 hover:opacity-100"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Socials */}
          <div className="flex flex-wrap gap-3 sm:gap-4">
            {SOCIALS.map(({ label, icon: Icon, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </FadeIn>

      {/* Copyright */}
      <p className="mt-10 sm:mt-12 text-center text-xs font-light uppercase tracking-widest text-[#D7E2EA]/40">
        © {new Date().getFullYear()} Anisha Sinha — All rights reserved
      </p>
    </footer>
  )
}
