type CometProps = {
  className?: string
}

export default function Comet({ className = '' }: CometProps) {
  return (
    <span aria-hidden className={`comet ${className}`}>
      <span className="comet-tail" />
    </span>
  )
}
