import type { Anchors } from './anchors'
import { PETAL_WIDTH, SLAB_COUNT } from './palette'

/** Position (centre, document pixels, z towards the viewer), rotation and size of one slab. */
export interface Pose {
  x: number
  y: number
  z: number
  rx: number
  ry: number
  rz: number
  w: number
  h: number
  d: number
}

export interface PoseInput {
  anchors: Anchors
  /** Rotation of the hero rosette in radians. */
  spin: number
  /** 0 is an open envelope, 1 is sealed. */
  sealed: number
}

type PoseFn = (index: number, input: PoseInput) => Pose

/** Hero: petals around the portrait, sized to stay clear of the text below. */
const rosette: PoseFn = (i, { anchors: { portrait }, spin }) => {
  const radius = portrait.w / 2
  const angle = (i / SLAB_COUNT) * Math.PI * 2 + spin
  const distance = radius * 1.02
  return {
    x: portrait.x + radius + Math.sin(angle) * distance,
    y: portrait.y + portrait.h / 2 - Math.cos(angle) * distance,
    z: -60 - i * 8,
    rx: 0.35,
    ry: 0.35,
    rz: -angle + 0.3,
    w: radius * PETAL_WIDTH,
    h: radius * 1.05,
    d: 14,
  }
}

/** Projects: each slab sits behind its card with tilted corners showing. */
const dockedCards: PoseFn = (i, { anchors: { cards } }) => {
  const card = cards[i % cards.length]!
  const side = i % 2 === 0 ? 1 : -1
  return {
    x: card.x + card.w / 2 + side * 5,
    y: card.y + card.h / 2 + 5,
    z: -24,
    rx: 0,
    ry: 0,
    rz: side * 0.045,
    w: card.w * 1.01,
    h: card.h * 1.01,
    d: 12,
  }
}

/** Experience: index tabs along the right edge of the current job's card. */
const tabs: PoseFn = (i, { anchors: { experience: card, viewport } }) => {
  const peek = viewport.w < 768 ? 9 : 24
  const inset = 24
  const pitch = (card.h - inset * 2) / SLAB_COUNT
  const width = 96
  return {
    // Alternate how far tabs reach, like a well-used notebook.
    x: card.x + card.w - width / 2 + peek * (i % 2 === 0 ? 1 : 0.7),
    y: card.y + inset + pitch * (i + 0.5),
    z: -16,
    rx: 0,
    ry: 0,
    rz: 0,
    w: width,
    h: pitch * 0.8,
    d: 8,
  }
}

/** About: a fanned stack tucked behind the top right corner of the bio. */
const stack: PoseFn = (i, { anchors: { bio, viewport } }) => {
  const size = viewport.w < 768 ? 72 : 128
  // Spread any number of slabs over the same fan.
  const step = (i * 4) / Math.max(1, SLAB_COUNT - 1)
  return {
    x: bio.x + bio.w - size * 0.45 + step * size * 0.09,
    y: bio.y + size * 0.12 + step * size * 0.05,
    z: -30 - step * 18,
    rx: 0.15,
    ry: -0.35,
    rz: 0.25 - step * 0.16,
    w: size,
    h: size * 1.3,
    d: 12,
  }
}

/**
 * Contact: the first five slabs make an envelope (back, seal, pocket, letter, flap) that
 * closes on send. Any others hide behind its back.
 */
const envelope: PoseFn = (i, { anchors: { form, viewport }, sealed }) => {
  const margin = viewport.w - (form.x + form.w)
  const beside = margin > 280
  const size = beside ? Math.min(240, margin * 0.55) : 84
  const cx = beside ? form.x + form.w + margin / 2 : form.x + form.w - size * 0.7
  const cy = beside ? form.y + size * 0.8 : form.y + 24
  const height = size * 0.66
  const top = height / 2
  const flapHeight = size * 0.34
  const fold = Math.cos(sealed * Math.PI)
  const pocket = height * 0.62

  // Offsets from the envelope's centre: x, y (up), z, width, height.
  const parts: [number, number, number, number, number][] = [
    [0, 0, -16, size, height],
    [0, sealed * (top - flapHeight) + (1 - sealed) * (pocket - top - size * 0.16), 26, size * 0.13, size * 0.13],
    [0, -top + pocket / 2, 8, size, pocket],
    [0, size * 0.2 * (1 - sealed), -4, size * 0.86, height * 0.86],
    [0, top + (fold * flapHeight) / 2, -10 + sealed * 28, size * 0.96, flapHeight * Math.max(0.08, Math.abs(fold))],
  ]
  const [px, py, pz, w, h] = parts[i] ?? [0, 0, -24, size * 0.9, height * 0.85]

  // Tilt as one object: rotate each offset by the same angles as the slab itself.
  const rz = -0.12
  const ry = -0.3
  const x1 = px * Math.cos(rz) - py * Math.sin(rz)
  const y1 = px * Math.sin(rz) + py * Math.cos(rz)
  return {
    x: cx + x1 * Math.cos(ry) + pz * Math.sin(ry),
    y: cy - y1,
    z: -40 - x1 * Math.sin(ry) + pz * Math.cos(ry),
    rx: 0,
    ry,
    rz,
    w,
    h,
    d: 7,
  }
}

/** In page order: home, projects, experience, about, contact. */
export const poses: readonly PoseFn[] = [rosette, dockedCards, tabs, stack, envelope]

export function mixPose(a: Pose, b: Pose, t: number): Pose {
  const mix = (from: number, to: number) => from + (to - from) * t
  return {
    x: mix(a.x, b.x),
    y: mix(a.y, b.y),
    z: mix(a.z, b.z),
    rx: mix(a.rx, b.rx),
    ry: mix(a.ry, b.ry),
    rz: mix(a.rz, b.rz),
    w: mix(a.w, b.w),
    h: mix(a.h, b.h),
    d: mix(a.d, b.d),
  }
}
