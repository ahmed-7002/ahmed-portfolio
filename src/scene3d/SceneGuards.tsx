import { useEffect, useLayoutEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MathUtils, PerspectiveCamera } from 'three'

/** Places the camera so one world unit equals one CSS pixel at z = 0. */
export function PixelCamera() {
  const camera = useThree((state) => state.camera)
  const height = useThree((state) => state.size.height)
  const invalidate = useThree((state) => state.invalidate)

  useLayoutEffect(() => {
    if (!(camera instanceof PerspectiveCamera)) return
    const distance = height / 2 / Math.tan(MathUtils.degToRad(camera.fov / 2))
    camera.position.set(0, 0, distance)
    camera.near = distance / 10
    camera.far = distance * 3
    camera.updateProjectionMatrix()
    invalidate()
  }, [camera, height, invalidate])

  return null
}

/** Removed before React Three Fiber releases the context, so only real losses are reported. */
export function ContextLossGuard({ onLost }: { onLost: () => void }) {
  const gl = useThree((state) => state.gl)

  useEffect(() => {
    const canvas = gl.domElement
    const handle = (event: Event) => {
      event.preventDefault()
      onLost()
    }
    canvas.addEventListener('webglcontextlost', handle)
    return () => canvas.removeEventListener('webglcontextlost', handle)
  }, [gl, onLost])

  return null
}

const SAMPLE_FRAMES = 90
const SLOW_FRAME_MS = 1000 / 30
/** Rendering is on demand, so a long gap means idle time and not a slow frame. */
const IDLE_GAP_MS = 250

export function FrameRateGuard({ onSlow }: { onSlow: () => void }) {
  const sample = useRef({ last: 0, total: 0, frames: 0 })

  useFrame(() => {
    const s = sample.current
    const now = performance.now()
    const elapsed = now - s.last
    s.last = now
    if (elapsed > IDLE_GAP_MS) {
      s.total = 0
      s.frames = 0
      return
    }
    s.total += elapsed
    s.frames += 1
    if (s.frames < SAMPLE_FRAMES) return
    if (s.total / s.frames > SLOW_FRAME_MS) onSlow()
    s.total = 0
    s.frames = 0
  })

  return null
}
