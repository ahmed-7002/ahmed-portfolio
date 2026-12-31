import type { LucideIcon } from 'lucide-react'

interface IconLinkProps {
  href: string
  label: string
  icon: LucideIcon
}

export function IconLink({ href, label, icon: Icon }: IconLinkProps) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      aria-label={label}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className="p-3.5 rounded-2xl bg-white border border-stone-200 text-stone-600 hover:text-stone-900 hover:border-stone-400 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 shadow-sm"
    >
      <Icon className="w-5 h-5" aria-hidden />
    </a>
  )
}
