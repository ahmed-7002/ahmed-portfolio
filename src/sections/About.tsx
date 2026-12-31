import { Download } from 'lucide-react'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeader } from '../components/ui/SectionHeader'
import { SkillChip } from '../components/ui/SkillChip'
import { profile } from '../data/profile'
import { skills } from '../data/skills'

export function About() {
  return (
    <section id="about" className="py-24 px-4 relative overflow-hidden bg-white">
      <div className="absolute top-0 right-0 w-72 h-72 rounded-bl-full opacity-50 bg-butter" />
      <div className="absolute bottom-0 left-0 w-56 h-56 rounded-tr-full opacity-60 bg-page" />

      <Reveal className="max-w-5xl mx-auto relative z-10">
        <SectionHeader eyebrow="Who I Am" title="About Me" />

        <div
          data-scene-anchor="bio"
          className="mb-14 rounded-3xl p-8 md:p-12 border border-stone-100 bg-page shadow-panel"
        >
          <p className="text-lg md:text-xl text-stone-600 leading-relaxed max-w-3xl mx-auto text-center">
            {profile.bio}
          </p>
        </div>

        <h3 className="font-display text-2xl font-bold text-center mb-10 text-stone-800">Technical Skills</h3>
        <ul className="flex flex-wrap justify-center gap-4">
          {skills.map((skill) => (
            <SkillChip key={skill.name} skill={skill} />
          ))}
        </ul>

        {profile.resume && (
          <div className="mt-14 text-center">
            <a
              href={profile.resume.href}
              download={profile.resume.fileName}
              className="group inline-flex items-center bg-stone-800 text-white px-8 py-4 rounded-2xl hover:bg-stone-700 hover:-translate-y-1 transition-all duration-300 shadow-md hover:shadow-lg text-base font-semibold"
            >
              <Download className="w-5 h-5 mr-3 group-hover:animate-bounce" aria-hidden />
              Download Resume
            </a>
          </div>
        )}
      </Reveal>
    </section>
  )
}
