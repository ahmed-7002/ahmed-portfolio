import type { ReactNode } from 'react'

interface SectionHeaderProps {
  eyebrow: string
  title: string
  className?: string
  children?: ReactNode
}

export function SectionHeader({ eyebrow, title, className = 'mb-16', children }: SectionHeaderProps) {
  return (
    <div className={`text-center ${className}`}>
      <span className="block text-amber-800 text-caption font-semibold tracking-widest uppercase mb-2">
        {eyebrow}
      </span>
      <h2 className="font-display text-heading font-bold text-stone-800">{title}</h2>
      <div className="mt-4 mx-auto w-16 h-0.5 rounded-full bg-rule" />
      {children}
    </div>
  )
}
