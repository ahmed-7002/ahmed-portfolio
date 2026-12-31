import { Code, ExternalLink } from 'lucide-react'
import type { Project } from '../../data/types'

interface ProjectCardProps {
  project: Project
  number: number
}

export function ProjectCard({ project, number }: ProjectCardProps) {
  return (
    <article
      data-scene-anchor="project"
      className="group bg-white rounded-2xl p-7 border border-stone-100 shadow-card hover:shadow-card-hover hover:-translate-y-2 transition-[translate,box-shadow] duration-400"
    >
      <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 bg-stone-800 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-sm">
        <Code className="w-5 h-5 text-white" aria-hidden />
      </div>
      <div className="text-xs font-bold tracking-widest text-stone-300 mb-2 uppercase">
        Project {String(number).padStart(2, '0')}
      </div>
      <h3 className="text-lg font-bold mb-3 text-stone-800 group-hover:text-amber-800 transition-colors duration-300 leading-snug">
        {project.title}
      </h3>
      <p className="text-stone-500 mb-6 leading-relaxed text-sm">{project.description}</p>
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.linkText}: ${project.title}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-700 hover:text-amber-700 transition-all duration-300 group-hover:translate-x-1 border-b border-stone-200 hover:border-amber-400 pb-0.5"
      >
        {project.linkText}
        <ExternalLink
          className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform duration-300"
          aria-hidden
        />
      </a>
    </article>
  )
}
