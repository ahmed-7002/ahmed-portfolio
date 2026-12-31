import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation, sectionIds } from '../../data/navigation'
import { profile } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { MobileMenu } from './MobileMenu'

export function Navbar() {
  const active = useActiveSection(sectionIds)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  return (
    <nav
      aria-label="Main"
      className="fixed top-0 w-full z-50 border-b border-stone-200/60 bg-page/88 backdrop-blur-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="font-display text-xl font-bold text-stone-800 tracking-tight select-none">
            {profile.name}
          </div>

          <div className="hidden md:flex items-center gap-1">
            {navigation.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  active === id
                    ? 'bg-stone-800 text-white shadow-md'
                    : 'text-stone-500 hover:text-stone-800 hover:bg-stone-100'
                }`}
              >
                {label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="md:hidden p-2 rounded-xl text-stone-500 hover:text-stone-800 hover:bg-stone-100 transition-all duration-200"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          </button>
        </div>
      </div>

      <MobileMenu isOpen={isOpen} active={active} onNavigate={() => setIsOpen(false)} />
    </nav>
  )
}
