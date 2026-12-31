import type { SectionId } from '../../data/types'
import { NavLinks } from './NavLinks'

interface MobileMenuProps {
  isOpen: boolean
  active: SectionId | undefined
  onNavigate: () => void
}

/** Grows out of the menu button, which sits above its top right corner. */
export function MobileMenu({ isOpen, active, onNavigate }: MobileMenuProps) {
  return (
    <div
      id="mobile-menu"
      // `inert` keeps the closed menu's links out of the tab order.
      inert={!isOpen}
      className={`md:hidden absolute top-full right-4 mt-2 w-56 p-2 rounded-2xl border border-stone-200/60 bg-page/98 shadow-lg origin-top-right transition-[scale,opacity,visibility] ${
        isOpen ? 'scale-100 opacity-100 duration-300 ease-spring' : 'invisible scale-90 opacity-0 duration-150 ease-out'
      }`}
    >
      <NavLinks active={active} orientation="vertical" onNavigate={onNavigate} />
    </div>
  )
}
