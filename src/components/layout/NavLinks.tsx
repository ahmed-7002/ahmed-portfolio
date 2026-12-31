import { useLayoutEffect, useRef } from 'react'
import { navigation } from '../../data/navigation'
import type { SectionId } from '../../data/types'

interface NavLinksProps {
  active: SectionId | undefined
  orientation: 'horizontal' | 'vertical'
  onNavigate?: () => void
}

const layouts = {
  horizontal: { list: 'flex items-center gap-1', link: 'px-4 py-2 rounded-full', pill: 'glide-x' },
  vertical: { list: 'flex flex-col gap-1', link: 'px-4 py-3 rounded-xl', pill: 'glide-y' },
}

/**
 * The active pill is a dark copy of the list, clipped to the active link. Its leading
 * edge moves first and its trailing edge springs after it (see `glide` in motion.css).
 */
export function NavLinks({ active, orientation, onNavigate }: NavLinksProps) {
  const listRef = useRef<HTMLDivElement>(null)
  const pillRef = useRef<HTMLDivElement>(null)
  const layout = layouts[orientation]

  useLayoutEffect(() => {
    const list = listRef.current
    const pill = pillRef.current
    const link = list?.querySelector<HTMLElement>(`[href="#${active}"]`)
    if (!list || !pill || !link) return

    const place = () => {
      const horizontal = orientation === 'horizontal'
      const start = horizontal ? link.offsetLeft : link.offsetTop
      const length = horizontal ? link.offsetWidth : link.offsetHeight
      const total = horizontal ? list.offsetWidth : list.offsetHeight
      const previous = parseFloat(pill.style.getPropertyValue('--glide-start'))
      pill.dataset.direction = Number.isNaN(previous) ? 'none' : start >= previous ? 'forward' : 'back'
      pill.style.setProperty('--glide-start', `${start}px`)
      pill.style.setProperty('--glide-end', `${total - start - length}px`)
    }
    place()
    const observer = new ResizeObserver(place)
    observer.observe(list)
    return () => observer.disconnect()
  }, [active, orientation])

  return (
    <div ref={listRef} className={`relative ${layout.list}`}>
      {navigation.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={onNavigate}
          aria-current={active === id ? 'true' : undefined}
          className={`${layout.link} text-caption font-medium text-stone-600 hover:text-stone-800 hover:bg-stone-100 transition-colors duration-200`}
        >
          {label}
        </a>
      ))}
      <div
        ref={pillRef}
        aria-hidden
        className={`absolute inset-0 pointer-events-none bg-stone-800 ${layout.list} ${layout.pill} ${
          orientation === 'vertical' ? 'items-stretch' : ''
        }`}
      >
        {navigation.map(({ id, label }) => (
          <span key={id} className={`${layout.link} text-caption font-medium text-white`}>
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
