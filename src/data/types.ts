export interface Project {
  id: string
  title: string
  description: string
  link: string
  linkText: string
}

export type SkillIcon = 'code' | 'layers' | 'globe' | 'palette' | 'server' | 'terminal' | 'database' | 'zap' | 'git' | 'gamepad'

export interface Skill {
  name: string
  icon: SkillIcon
}

export interface Job {
  id: string
  role: string
  company: string
  period: string
  points: readonly string[]
}

export interface Profile {
  name: string
  role: string
  tagline: string
  bio: string
  /** `null` hides the matching button until a real URL or file exists. */
  githubUrl: string | null
  linkedinUrl: string | null
  resume: { href: string; fileName: string } | null
}

export type SectionId = 'home' | 'projects' | 'experience' | 'about' | 'contact'
