import { ExternalLink, Github, Linkedin, Mail } from 'lucide-react'
import { AmbientGlow } from '../components/ui/AmbientGlow'
import { IconLink } from '../components/ui/IconLink'
import { MagneticLink } from '../components/ui/MagneticLink'
import { Portrait } from '../components/ui/Portrait'
import { profile } from '../data/profile'

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center px-4 pt-32 pb-16 sm:pb-8 overflow-hidden bg-page"
    >
      <AmbientGlow tone="amber" className="top-1/8 left-0 size-[40rem] animate-blob-drift-a" />
      <AmbientGlow tone="orange" className="bottom-0 right-0 size-[40rem] animate-blob-drift-b" />

      <div className="absolute top-24 right-16 w-20 h-20 rounded-full border border-stone-200/60 hidden lg:block" />
      <div className="absolute bottom-32 left-16 size-12 border border-amber-200/50 rotate-45 animate-float-gentle hidden lg:block" />
      <div className="absolute top-40 left-24 w-6 h-6 rounded-full bg-amber-200/40 animate-pulse hidden lg:block" />

      <div className="text-center animate-fade-in relative z-10 max-w-3xl my-auto px-4 w-full">
        <Portrait alt={profile.name} />

        <div className="relative inline-flex items-center gap-2 bg-white border border-stone-200 rounded-full px-4 py-1 mb-4 shadow-sm">
          <span className="text-stone-500 text-caption font-semibold tracking-widest uppercase">{profile.role}</span>
        </div>

        <h1 className="font-display text-display font-bold text-stone-800 tracking-tight mb-4">
          {profile.name}
        </h1>

        <p className="text-body text-stone-600 max-w-lg mx-auto mb-10 text-balance">
          {profile.tagline}
        </p>

        <div className="flex flex-wrap justify-center items-center gap-4">
          {profile.githubUrl && <IconLink href={profile.githubUrl} label="GitHub" icon={Github} />}
          {profile.linkedinUrl && <IconLink href={profile.linkedinUrl} label="LinkedIn" icon={Linkedin} />}
          <IconLink href="#contact" label="Email" icon={Mail} />
          <MagneticLink href="#projects">
            View My Work
            <ExternalLink className="size-4" aria-hidden />
          </MagneticLink>
        </div>
      </div>

      {/* In the page flow, so it can never sit behind the buttons on short windows. */}
      <div
        aria-hidden
        className="relative mt-8 flex-col items-center gap-1 animate-bounce-subtle hidden sm:flex"
      >
        <span className="text-stone-600 text-caption tracking-widest uppercase font-medium">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-stone-300 to-transparent" />
      </div>
    </section>
  )
}
