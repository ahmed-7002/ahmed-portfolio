import type { ReactNode } from 'react'

interface SectionHeaderProps {
  eyebrow: string
  title: string
  className?: string
  children?: ReactNode
}

export function SectionHeader({ eyebrow, title, className = 'mb-14', children }: SectionHeaderProps) {
  return (
    <div className={`text-center ${className}`}>
      <span className="inline-block text-amber-700/70 text-xs font-bold tracking-widest uppercase mb-3">
        {eyebrow}
      </span>
      <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-800 leading-tight">{title}</h2>
      <div className="mt-5 mx-auto w-14 h-0.5 rounded-full bg-rule" />
      {children}
    </div>
  )
}
