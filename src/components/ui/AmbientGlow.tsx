const tones = {
  amber: 'from-amber-400/12',
  orange: 'from-orange-300/12',
}

interface AmbientGlowProps {
  tone: keyof typeof tones
  /** Position, size and optional drift animation. */
  className: string
}

/** A gradient rather than a blur filter, which costs phones far more to draw. */
export function AmbientGlow({ tone, className }: AmbientGlowProps) {
  return (
    <div
      aria-hidden
      className={`absolute rounded-full pointer-events-none bg-radial to-transparent to-70% ${tones[tone]} ${className}`}
    />
  )
}
