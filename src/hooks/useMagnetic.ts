import { useRef, type PointerEvent } from 'react'

const PULL = 0.2

/**
 * Leans an element towards the mouse by setting `--pull-x` and `--pull-y` on its wrapper.
 * Attach to a wrapper that stays still: tracking the moving element itself would jitter.
 */
export function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  const set = (x: number, y: number, active: boolean) => {
    const element = ref.current
    if (!element) return
    element.toggleAttribute('data-pulling', active)
    element.style.setProperty('--pull-x', `${x.toFixed(1)}px`)
    element.style.setProperty('--pull-y', `${y.toFixed(1)}px`)
  }

  return {
    ref,
    onPointerMove: (event: PointerEvent<T>) => {
      if (event.pointerType !== 'mouse') return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const box = event.currentTarget.getBoundingClientRect()
      set(
        (event.clientX - box.left - box.width / 2) * PULL,
        (event.clientY - box.top - box.height / 2) * PULL,
        true,
      )
    },
    onPointerLeave: () => set(0, 0, false),
  }
}
