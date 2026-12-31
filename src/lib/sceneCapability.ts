export type SceneTier = 'full' | 'lite' | 'static'

interface NavigatorHints extends Navigator {
  deviceMemory?: number
  connection?: { saveData?: boolean }
}

function hasHardwareWebGL(): boolean {
  try {
    const context = document
      .createElement('canvas')
      .getContext('webgl2', { failIfMajorPerformanceCaveat: true })
    // Browsers cap live contexts, so release the probe straight away.
    context?.getExtension('WEBGL_lose_context')?.loseContext()
    return context !== null
  } catch {
    return false
  }
}

export function detectSceneTier(): SceneTier {
  const { deviceMemory = 8, connection, hardwareConcurrency = 8 } = navigator as NavigatorHints
  if (connection?.saveData || !hasHardwareWebGL()) return 'static'
  const compact = window.matchMedia('(max-width: 1023px), (pointer: coarse)').matches
  return compact || deviceMemory <= 4 || hardwareConcurrency <= 4 ? 'lite' : 'full'
}

export function lowerTier(tier: SceneTier): SceneTier {
  return tier === 'full' ? 'lite' : 'static'
}
