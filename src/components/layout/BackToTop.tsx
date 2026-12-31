import { ChevronUp } from 'lucide-react'
import { useScrolledPast } from '../../hooks/useScrolledPast'

export function BackToTop() {
  const visible = useScrolledPast(400)
  if (!visible) return null
  return (
    <button
      type="button"
      // Smoothness comes from CSS, so it respects reduced-motion settings.
      onClick={() => window.scrollTo({ top: 0 })}
      className="fixed bottom-8 right-6 sm:right-8 bg-stone-800 text-white p-3 rounded-full hover:bg-stone-700 hover:-translate-y-1 hover:scale-110 transition-all duration-300 shadow-lg z-40"
      aria-label="Back to top"
    >
      <ChevronUp className="w-5 h-5" aria-hidden />
    </button>
  )
}
