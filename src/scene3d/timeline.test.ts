import { describe, expect, it } from 'vitest'
import type { Anchors } from './anchors'
import { SLAB_COUNT, slabs } from './palette'
import { poses } from './poses'
import { buildTimeline, progressAt, staggered } from './timeline'

const box = (x: number, y: number, w: number, h: number) => ({ x, y, w, h })

const desktop: Anchors = {
  portrait: box(632, 200, 176, 176),
  cards: slabs.map((_, i) => box(80 + (i % 3) * 436, 1167 + Math.floor(i / 3) * 350, 408, 322)),
  experience: box(272, 2450, 896, 260),
  bio: box(208, 3105, 1024, 227),
  form: box(432, 3945, 576, 545),
  viewport: { w: 1440, h: 900 },
  maxScroll: 3770,
}
const tall: Anchors = { ...desktop, viewport: { w: 1440, h: 3000 }, maxScroll: 1670 }
const phone: Anchors = {
  portrait: box(123, 200, 144, 144),
  cards: slabs.map((_, i) => box(16, 1100 + i * 340, 358, 320)),
  experience: box(16, 4350, 358, 420),
  bio: box(16, 5235, 358, 360),
  form: box(16, 6280, 358, 520),
  viewport: { w: 390, h: 844 },
  maxScroll: 6139,
}

describe.each([['desktop', desktop], ['tall', tall], ['phone', phone]])('%s timeline', (_name, anchors) => {
  const holds = buildTimeline(anchors)

  it('is ordered and never jumps backwards while scrolling down', () => {
    let last = 0
    for (let y = 0; y <= anchors.maxScroll; y += 7) {
      const progress = progressAt(y, holds)
      expect(progress).toBeGreaterThanOrEqual(last)
      expect(progress - last).toBeLessThan(0.1)
      last = progress
    }
  })

  it('starts on the hero pose', () => expect(progressAt(0, holds)).toBe(0))

  it('gives every slab finite, positive geometry in every pose', () => {
    for (const pose of poses) {
      for (let i = 0; i < SLAB_COUNT; i++) {
        for (const sealed of [0, 0.5, 1]) {
          const result = pose(i, { anchors, spin: 1, sealed })
          expect(Object.values(result).every(Number.isFinite)).toBe(true)
          expect(Math.min(result.w, result.h, result.d)).toBeGreaterThan(0)
        }
      }
    }
  })
})

describe('progressAt', () => {
  it.each([['desktop', desktop], ['phone', phone]])('reaches the contact pose on %s', (_name, anchors) => {
    expect(progressAt(anchors.maxScroll, buildTimeline(anchors))).toBe(poses.length - 1)
  })
})

describe('staggered', () => {
  it('starts at 0 and ends at 1 for every slab', () => {
    for (let i = 0; i < 5; i++) {
      expect(staggered(0, i, 5)).toBe(0)
      expect(staggered(1, i, 5)).toBe(1)
    }
  })
})
