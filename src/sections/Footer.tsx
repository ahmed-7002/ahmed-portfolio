import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="relative z-10 bg-stone-800 text-stone-400 py-8 px-4 text-center">
      <p className="text-caption tabular-nums">
        Crafted with care by <span className="font-display text-amber-300 font-semibold">{profile.name}</span> ·{' '}
        {new Date().getFullYear()}
      </p>
    </footer>
  )
}
