import { Phone } from 'lucide-react'
import { telHref, mailHref } from '../config'

type ContactButtonProps = {
  variant?: 'icon' | 'text'
  className?: string
}

const GRADIENT_STYLE = {
  background:
    'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
  boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
  outline: '2px solid #ffffff',
  outlineOffset: '-3px',
}

export default function ContactButton({
  variant = 'icon',
  className = '',
}: ContactButtonProps) {
  if (variant === 'text') {
    return (
      <a
        href={mailHref}
        className={`inline-block rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.03] ${className}`}
        style={GRADIENT_STYLE}
      >
        Contact Me
      </a>
    )
  }

  return (
    <a
      href={telHref}
      aria-label="Call Anisha"
      className={`inline-flex items-center justify-center rounded-full text-white transition-transform duration-200 hover:scale-[1.06] h-28 w-28 sm:h-32 sm:w-32 md:h-40 md:w-40 ${className}`}
      style={GRADIENT_STYLE}
    >
      <Phone
        className="h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20"
        fill="currentColor"
        strokeWidth={1.5}
      />
    </a>
  )
}
