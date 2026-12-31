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
      className="flex items-center justify-center size-12 rounded-2xl bg-white border border-stone-200 text-stone-600 hover:text-stone-900 hover:border-stone-400 hover:shadow-md hover:-translate-y-1 transition-[translate,box-shadow,color,border-color] duration-300 ease-spring shadow-sm"
    >
      <Icon className="size-5" aria-hidden />
    </a>
  )
}
