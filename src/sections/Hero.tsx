import { ExternalLink, Github, Linkedin, Mail } from 'lucide-react'
import { IconLink } from '../components/ui/IconLink'
import { Portrait } from '../components/ui/Portrait'
import { profile } from '../data/profile'

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-4 pt-24 pb-12 overflow-hidden bg-page"
    >
      <div className="absolute top-1/4 left-1/6 w-80 h-80 rounded-full blur-3xl animate-blob-drift-a bg-amber-400/12" />
      <div className="absolute bottom-1/4 right-1/6 w-96 h-96 rounded-full blur-3xl animate-blob-drift-b bg-orange-300/10" />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full blur-3xl animate-blob-drift-c bg-stone-300/25" />

      <div className="absolute top-24 right-16 w-20 h-20 rounded-full border border-stone-200/60 hidden lg:block" />
      <div className="absolute bottom-28 left-14 w-12 h-12 border border-amber-200/50 rotate-45 animate-float-gentle hidden lg:block" />
      <div className="absolute top-40 left-24 w-6 h-6 rounded-full bg-amber-200/40 animate-pulse hidden lg:block" />

      <div className="text-center animate-fade-in relative z-10 max-w-3xl mx-auto px-4 w-full">
        <Portrait alt={profile.name} />

        <div className="inline-flex items-center gap-2 bg-white border border-stone-200 rounded-full px-4 py-1.5 mb-5 shadow-sm">
          <span className="text-stone-400 text-xs font-semibold tracking-widest uppercase">{profile.role}</span>
        </div>

        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-stone-800 leading-tight tracking-tight mb-5">
          {profile.name}
        </h1>

        <p className="text-base md:text-lg text-stone-500 max-w-xl mx-auto leading-relaxed mb-10">
          {profile.tagline}
        </p>

        <div className="flex flex-wrap justify-center items-center gap-3">
          {profile.githubUrl && <IconLink href={profile.githubUrl} label="GitHub" icon={Github} />}
          {profile.linkedinUrl && <IconLink href={profile.linkedinUrl} label="LinkedIn" icon={Linkedin} />}
          <IconLink href="#contact" label="Email" icon={Mail} />
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-stone-800 text-white px-6 py-3.5 rounded-2xl hover:bg-stone-700 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 font-medium text-sm shadow-md"
          >
            View My Work
            <ExternalLink className="w-4 h-4" aria-hidden />
          </a>
        </div>
      </div>

      <div
        aria-hidden
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-1 animate-bounce-subtle hidden sm:flex"
      >
        <span className="text-stone-400 text-xs tracking-widest uppercase font-medium">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-stone-300 to-transparent" />
      </div>
    </section>
  )
}
