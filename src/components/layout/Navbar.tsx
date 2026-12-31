import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { sectionIds } from '../../data/navigation'
import { profile } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { MobileMenu } from './MobileMenu'
import { NavLinks } from './NavLinks'

export function Navbar() {
  const active = useActiveSection(sectionIds)
  const [isOpen, setIsOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      buttonRef.current?.focus()
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [isOpen])

  return (
    <nav ref={navRef} aria-label="Main" className="glass fixed top-0 w-full z-50 border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <div className="font-display text-body font-bold text-stone-800 tracking-tight select-none">
          {profile.name}
        </div>

        <div className="hidden md:block">
          <NavLinks active={active} orientation="horizontal" />
        </div>

        <button
          ref={buttonRef}
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="md:hidden p-2 rounded-xl text-stone-600 hover:text-stone-800 hover:bg-stone-100 transition-colors duration-200"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
        </button>
      </div>

      <MobileMenu isOpen={isOpen} active={active} onNavigate={() => setIsOpen(false)} />
    </nav>
  )
}
