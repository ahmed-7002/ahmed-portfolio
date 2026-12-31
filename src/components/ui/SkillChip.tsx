import { Code, Database, Globe, Palette, type LucideIcon } from 'lucide-react'
import type { Skill, SkillIcon } from '../../data/types'

const icons: Record<SkillIcon, LucideIcon> = {
  code: Code,
  globe: Globe,
  palette: Palette,
  database: Database,
}

export function SkillChip({ skill }: { skill: Skill }) {
  const Icon = icons[skill.icon]
  return (
    <li className="group flex items-center gap-2.5 bg-white border border-stone-200 text-stone-700 px-6 py-3.5 rounded-2xl shadow-chip hover:bg-stone-800 hover:text-white hover:border-stone-800 hover:-translate-y-1 hover:shadow-md transition-all duration-300 cursor-default select-none">
      <Icon
        className="w-5 h-5 text-amber-600 group-hover:text-amber-300 group-hover:scale-110 transition-all duration-300"
        aria-hidden
      />
      <span className="font-semibold">{skill.name}</span>
    </li>
  )
}
