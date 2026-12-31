import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import type { Mesh } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { onMessageSent } from '../lib/sceneSignals'
import { measureAnchors, type Anchors } from './anchors'
import { SLAB_COUNT, slabColors } from './palette'
import { mixPose, poses } from './poses'
import { buildTimeline, progressAt, staggered, type Hold } from './timeline'

const DAMPING = 6
const SETTLED = 0.0005
const SEALED_MS = 4000
const IDLE_SPIN = 0.12
const SCROLL_SPIN = 0.0015

interface ProjectSlabsProps {
  detailed: boolean
  onFirstFrame: () => void
}

export function ProjectSlabs({ detailed, onFirstFrame }: ProjectSlabsProps) {
  const invalidate = useThree((state) => state.invalidate)
  const size = useThree((state) => state.size)
  const meshes = useRef<(Mesh | null)[]>([])
  const layout = useRef<{ anchors: Anchors; holds: Hold[] } | null>(null)
  const motion = useRef({ progress: -1, spin: 0, sealed: 0, sealTarget: 0, drawn: false })

  const geometry = useMemo(() => new RoundedBoxGeometry(1, 1, 1, detailed ? 5 : 2, 0.08), [detailed])
  useEffect(() => () => geometry.dispose(), [geometry])

  useEffect(() => {
    const remeasure = () => {
      const anchors = measureAnchors({ w: size.width, h: size.height })
      layout.current = anchors && { anchors, holds: buildTimeline(anchors) }
      invalidate()
    }
    remeasure()
    const onScroll = () => invalidate()
    const observer = new ResizeObserver(remeasure)
    observer.observe(document.body)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [invalidate, size.width, size.height])

  useEffect(() => {
    let timer: number | undefined
    const unsubscribe = onMessageSent(() => {
      window.clearTimeout(timer)
      motion.current.sealTarget = 1
      invalidate()
      timer = window.setTimeout(() => {
        motion.current.sealTarget = 0
        invalidate()
      }, SEALED_MS)
    })
    return () => {
      unsubscribe()
      window.clearTimeout(timer)
    }
  }, [invalidate])

  useFrame((_state, delta) => {
    if (!layout.current) return
    const { anchors, holds } = layout.current
    const m = motion.current
    const dt = Math.min(delta, 0.05)
    const ease = 1 - Math.exp(-DAMPING * dt)
    const scroll = window.scrollY

    // Damp only the blend. Anchored positions follow scroll exactly, so docked slabs never lag.
    const target = progressAt(scroll, holds)
    m.progress = m.progress < 0 ? target : m.progress + (target - m.progress) * ease
    if (Math.abs(target - m.progress) < SETTLED) m.progress = target
    m.sealed += (m.sealTarget - m.sealed) * ease
    if (Math.abs(m.sealTarget - m.sealed) < SETTLED) m.sealed = m.sealTarget

    const heroVisible = m.progress < 1
    if (detailed && heroVisible) m.spin += dt * IDLE_SPIN

    const from = Math.min(Math.floor(m.progress), poses.length - 1)
    const to = Math.min(from + 1, poses.length - 1)
    const input = { anchors, spin: m.spin + scroll * SCROLL_SPIN, sealed: m.sealed }

    meshes.current.forEach((mesh, i) => {
      if (!mesh) return
      const pose = mixPose(
        poses[from]!(i, input),
        poses[to]!(i, input),
        staggered(m.progress - from, i, SLAB_COUNT),
      )
      // One world unit is one CSS pixel on the z = 0 plane.
      mesh.position.set(
        pose.x - anchors.viewport.w / 2,
        anchors.viewport.h / 2 - (pose.y - scroll),
        pose.z,
      )
      mesh.rotation.set(pose.rx, pose.ry, pose.rz)
      mesh.scale.set(pose.w, pose.h, pose.d)
    })

    if (!m.drawn) {
      m.drawn = true
      onFirstFrame()
    }
    if (m.progress !== target || m.sealed !== m.sealTarget || (detailed && heroVisible)) invalidate()
  })

  return slabColors.map((color, i) => (
    <mesh
      key={color}
      ref={(mesh) => {
        meshes.current[i] = mesh
      }}
      geometry={geometry}
      frustumCulled={false}
    >
      <meshStandardMaterial color={color} roughness={0.55} metalness={0.05} />
    </mesh>
  ))
}
