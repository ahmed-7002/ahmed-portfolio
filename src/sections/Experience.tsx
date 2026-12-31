import { JobCard } from '../components/ui/JobCard'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeader } from '../components/ui/SectionHeader'
import { experience } from '../data/experience'

export function Experience() {
  return (
    <section id="experience" className="py-24 px-4 relative overflow-hidden bg-page">
      <Reveal className="max-w-4xl mx-auto relative z-10">
        <SectionHeader eyebrow="Where I've Worked" title="Experience" />
        <ol className="space-y-6">
          {experience.map((job, index) => (
            <JobCard key={job.id} job={job} featured={index === 0} />
          ))}
        </ol>
      </Reveal>
    </section>
  )
}
