import { AmbientGlow } from '../components/ui/AmbientGlow'
import { ProjectCard } from '../components/ui/ProjectCard'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeader } from '../components/ui/SectionHeader'
import { projects } from '../data/projects'

export function Projects() {
  return (
    <section id="projects" className="py-24 px-4 relative overflow-hidden bg-sand">
      <div className="absolute inset-0 opacity-25 bg-dot-grid" />
      <AmbientGlow tone="amber" className="-top-48 -right-48 size-[40rem]" />

      <Reveal className="max-w-7xl mx-auto relative z-10">
        <SectionHeader eyebrow="My Work" title="Featured Projects" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} number={index + 1} />
          ))}
        </div>
      </Reveal>
    </section>
  )
}
