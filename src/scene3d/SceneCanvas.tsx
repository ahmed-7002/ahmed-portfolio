import { Canvas } from '@react-three/fiber'
import { ProjectSlabs } from './ProjectSlabs'
import { ContextLossGuard, FrameRateGuard, PixelCamera } from './SceneGuards'

export interface SceneCanvasProps {
  tier: 'full' | 'lite'
  onFirstFrame: () => void
  onContextLost: () => void
  onSlow: () => void
}

export default function SceneCanvas({ tier, onFirstFrame, onContextLost, onSlow }: SceneCanvasProps) {
  const full = tier === 'full'
  return (
    <Canvas
      flat
      frameloop="demand"
      dpr={[1, full ? 2 : 1.5]}
      resize={{ scroll: false }}
      camera={{ fov: 30 }}
      gl={{ alpha: true, antialias: true, powerPreference: full ? 'high-performance' : 'low-power' }}
    >
      <PixelCamera />
      <ContextLossGuard onLost={onContextLost} />
      <FrameRateGuard onSlow={onSlow} />
      <ambientLight intensity={2} />
      <directionalLight position={[-300, 500, 700]} intensity={1.5} />
      <ProjectSlabs detailed={full} onFirstFrame={onFirstFrame} />
    </Canvas>
  )
}
