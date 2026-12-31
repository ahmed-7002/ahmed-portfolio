import type { Anchors } from './anchors'

/** The scroll range in which a section's pose is held. Between ranges, poses blend. */
export interface Hold {
  start: number
  end: number
}

const MIN_TRANSITION = 120

export function buildTimeline({ cards, experience, bio, form, viewport, maxScroll }: Anchors): Hold[] {
  const { h } = viewport
  const gridTop = Math.min(...cards.map((card) => card.y))
  const gridBottom = Math.max(...cards.map((card) => card.y + card.h))
  const ranges: Hold[] = [
    { start: 0, end: h * 0.12 },
    { start: gridTop - h * 0.7, end: gridBottom - h * 0.6 },
    { start: experience.y - h * 0.7, end: experience.y + experience.h - h * 0.25 },
    { start: bio.y - h * 0.7, end: bio.y + bio.h - h * 0.25 },
    // On tall screens the page can end early; the last pose must still be reachable.
    { start: Math.min(form.y - h * 0.7, maxScroll), end: Infinity },
  ]

  let previousEnd = -Infinity
  return ranges.map(({ start, end }) => {
    const from = Math.max(start, previousEnd + MIN_TRANSITION)
    const hold = { start: from, end: Math.max(end, from) }
    previousEnd = hold.end
    return hold
  })
}

/** Maps scroll to a pose position: 1 is the second pose, 1.5 is halfway to the third. */
export function progressAt(scroll: number, holds: readonly Hold[]): number {
  for (let i = 0; i < holds.length; i++) {
    const hold = holds[i]!
    if (scroll < hold.start) {
      const from = holds[i - 1]?.end ?? hold.start
      return i === 0 ? 0 : i - 1 + (scroll - from) / (hold.start - from)
    }
    if (scroll <= hold.end) return i
  }
  return holds.length - 1
}

/** Eased progress for one slab, delayed by its index so slabs travel one after another. */
export function staggered(fraction: number, index: number, count: number): number {
  const delay = 0.4
  const t = Math.min(1, Math.max(0, (fraction - (delay * index) / Math.max(1, count - 1)) / (1 - delay)))
  return t * t * (3 - 2 * t)
}
