import type { Job } from '../../data/types'

interface JobCardProps {
  job: Job
  /** The 3D slabs dock to the featured card. */
  featured: boolean
}

export function JobCard({ job, featured }: JobCardProps) {
  return (
    <li
      data-scene-anchor={featured ? 'experience' : undefined}
      className="bg-white rounded-2xl p-6 md:p-8 border border-stone-100 shadow-card"
    >
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="text-body font-bold text-stone-800">
          {job.role} <span className="font-semibold text-amber-800">· {job.company}</span>
        </h3>
        <p className="shrink-0 text-caption font-medium text-stone-500 tabular-nums">{job.period}</p>
      </div>
      <ul className="list-disc pl-4 space-y-2 text-body text-stone-600 marker:text-rule">
        {job.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </li>
  )
}
