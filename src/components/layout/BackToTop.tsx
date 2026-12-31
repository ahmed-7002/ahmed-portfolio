import { ChevronUp } from 'lucide-react'
import { sectionIds } from '../../data/navigation'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrolledPast } from '../../hooks/useScrolledPast'

export function BackToTop() {
  const visible = useScrolledPast(400)
  const overForm = useActiveSection(sectionIds) === 'contact'
  return (
    <button
      type="button"
      inert={!visible}
      // Smoothness comes from CSS, so it respects reduced-motion settings.
      onClick={() => window.scrollTo({ top: 0 })}
      className={`fixed bottom-8 right-6 sm:right-8 z-40 p-3 rounded-full bg-stone-800 text-white shadow-lg hover:bg-stone-700 transition-[scale,opacity,visibility,background-color] duration-300 ease-spring ${
        visible ? 'hover:scale-110' : 'invisible scale-75 opacity-0'
      } ${
        // On narrow screens it would cover the Send button.
        overForm ? 'max-md:invisible max-md:scale-75 max-md:opacity-0' : ''
      }`}
      aria-label="Back to top"
    >
      <ChevronUp className="size-5" aria-hidden />
    </button>
  )
}
