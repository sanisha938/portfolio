type LiveProjectButtonProps = {
  href?: string
  label?: string
  className?: string
}

export default function LiveProjectButton({
  href,
  label = 'View Project',
  className = '',
}: LiveProjectButtonProps) {
  const classes = `rounded-full border-2 border-[#D7E2EA] px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 ${className}`

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-block ${classes}`}
      >
        {label}
      </a>
    )
  }

  return <button className={classes}>{label}</button>
}
