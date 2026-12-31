import { useEffect, useState } from 'react'
import type { SectionId } from '../data/types'

const NAV_OFFSET = 100

/** Tracks which section sits under the navbar. `ids` must be a stable reference. */
export function useActiveSection(ids: readonly SectionId[]): SectionId | undefined {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const position = window.scrollY + NAV_OFFSET
      const current = ids.find((id) => {
        const element = document.getElementById(id)
        return (
          element !== null &&
          position >= element.offsetTop &&
          position < element.offsetTop + element.offsetHeight
        )
      })
      if (current) setActive(current)
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [ids])

  return active
}
