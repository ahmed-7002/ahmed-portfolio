import {
  Code,
  Database,
  Gamepad2,
  GitBranch,
  Globe,
  Layers,
  Palette,
  Server,
  Terminal,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import type { Skill, SkillIcon } from '../../data/types'

const icons: Record<SkillIcon, LucideIcon> = {
  code: Code,
  globe: Globe,
  palette: Palette,
  database: Database,
  layers: Layers,
  server: Server,
  terminal: Terminal,
  zap: Zap,
  git: GitBranch,
  gamepad: Gamepad2,
}

export function SkillChip({ skill }: { skill: Skill }) {
  const Icon = icons[skill.icon]
  return (
    <li className="flex items-center gap-2 bg-white border border-stone-200 text-stone-700 h-12 px-6 rounded-2xl shadow-chip">
      <Icon className="size-5 text-amber-600" aria-hidden />
      <span className="text-body font-semibold">{skill.name}</span>
    </li>
  )
}
