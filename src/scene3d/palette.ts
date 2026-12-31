import { projects } from '../data/projects'

/** Mirrors the tokens in styles/theme.css: the scene adds no colours of its own. */
const colors = [
  '#d4a96a', // rule
  '#292524', // stone-800
  '#fef3c7', // butter
  '#fafaf7', // page
  '#b8a99a', // dot
] as const

/** One slab per project, repeating the palette as needed. */
export const slabs = projects.map(({ id }, i) => ({ id, color: colors[i % colors.length]! }))

export const SLAB_COUNT = slabs.length

/** Hero petal width relative to the portrait's radius. Narrows so more petals still fit. */
export const PETAL_WIDTH = Math.min(0.9, 4.8 / SLAB_COUNT)
