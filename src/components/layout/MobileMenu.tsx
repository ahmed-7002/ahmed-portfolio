import { navigation } from '../../data/navigation'
import type { SectionId } from '../../data/types'

interface MobileMenuProps {
  isOpen: boolean
  active: SectionId | undefined
  onNavigate: () => void
}

export function MobileMenu({ isOpen, active, onNavigate }: MobileMenuProps) {
  return (
    <div
      id="mobile-menu"
      // `inert` keeps the collapsed links out of the tab order.
      inert={!isOpen}
      className={`md:hidden transition-all duration-300 overflow-hidden ${
        isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
      }`}
    >
      <div className="px-4 pt-2 pb-4 space-y-1 border-b border-stone-100 bg-page/98">
        {navigation.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={onNavigate}
            aria-current={active === id ? 'true' : undefined}
            className={`block px-4 py-3 rounded-xl text-base font-medium w-full text-left transition-all duration-300 ${
              active === id
                ? 'bg-stone-800 text-white'
                : 'text-stone-600 hover:text-stone-800 hover:bg-stone-100'
            }`}
          >
            {label}
          </a>
        ))}
      </div>
    </div>
  )
}
