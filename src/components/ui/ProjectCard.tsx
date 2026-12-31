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
      className="group flex flex-col items-start bg-white rounded-2xl p-6 border border-stone-100 shadow-card hover:shadow-card-hover hover:-translate-y-2 transition-[translate,box-shadow] duration-400 ease-spring"
    >
      <div className="flex items-center gap-2 mb-4 text-caption font-medium text-stone-500 tabular-nums">
        <Code className="size-4" aria-hidden />
        Project {String(number).padStart(2, '0')}
      </div>
      <h3 className="mb-2 text-body font-bold text-stone-800 group-hover:text-amber-800 transition-colors duration-200">
        {project.title}
      </h3>
      <p className="mb-6 text-caption text-stone-600">{project.description}</p>
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.linkText}: ${project.title}`}
        className="mt-auto inline-flex items-center gap-2 pb-1 border-b border-stone-200 text-caption font-semibold text-stone-700 hover:text-amber-700 hover:border-amber-400 transition-colors duration-200"
      >
        {project.linkText}
        <ExternalLink
          className="size-4 group-hover:translate-x-1 transition-transform duration-300 ease-spring"
          aria-hidden
        />
      </a>
    </article>
  )
}
