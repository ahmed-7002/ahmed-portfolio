import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { ErrorBoundary } from '../components/ErrorBoundary'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { detectSceneTier, lowerTier, type SceneTier } from '../lib/sceneCapability'

const SceneCanvas = lazy(() => import('./SceneCanvas'))

const MAX_CONTEXT_LOSSES = 2
const REMOUNT_DELAY_MS = 1000

/** While set, CSS swaps the static slabs in the hero for the live ones. */
function markLive(live: boolean) {
  document.documentElement.toggleAttribute('data-scene-live', live)
}

/** Resolves once the page has loaded and the browser is idle. */
function whenIdle(callback: () => void): () => void {
  let cancelIdle = () => {}
  const queue = () => {
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(callback, { timeout: 2000 })
      cancelIdle = () => window.cancelIdleCallback(id)
    } else {
      // Safari has no requestIdleCallback.
      const id = setTimeout(callback, 200)
      cancelIdle = () => clearTimeout(id)
    }
  }
  if (document.readyState === 'complete') queue()
  else window.addEventListener('load', queue, { once: true })
  return () => {
    window.removeEventListener('load', queue)
    cancelIdle()
  }
}

export function SceneRoot() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [tier, setTier] = useState<SceneTier>('static')
  const [live, setLive] = useState(false)
  const [suspended, setSuspended] = useState(false)
  const losses = useRef(0)

  useEffect(() => (reducedMotion ? undefined : whenIdle(() => setTier(detectSceneTier()))), [reducedMotion])

  const active = !reducedMotion && !suspended && tier !== 'static'

  useEffect(() => {
    if (!active) return
    return () => {
      markLive(false)
      setLive(false)
    }
  }, [active])

  // After a context loss, show the static slabs, then retry once with a fresh canvas.
  useEffect(() => {
    if (!suspended || losses.current >= MAX_CONTEXT_LOSSES) return
    const timer = window.setTimeout(() => setSuspended(false), REMOUNT_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [suspended])

  const onFirstFrame = useCallback(() => {
    markLive(true)
    setLive(true)
  }, [])
  const onContextLost = useCallback(() => {
    losses.current += 1
    setSuspended(true)
  }, [])
  const onSlow = useCallback(() => setTier(lowerTier), [])
  const onError = useCallback(() => setTier('static'), [])

  if (!active) return null
  return (
    <div
      aria-hidden
      className={`fixed inset-x-0 top-0 h-lvh z-[1] pointer-events-none transition-opacity duration-500 ${live ? 'opacity-100' : 'opacity-0'}`}
    >
      <ErrorBoundary onError={onError}>
        <Suspense fallback={null}>
          <SceneCanvas tier={tier} onFirstFrame={onFirstFrame} onContextLost={onContextLost} onSlow={onSlow} />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}
