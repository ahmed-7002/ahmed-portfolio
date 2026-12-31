import { PETAL_WIDTH, SLAB_COUNT, slabs } from './palette'

/**
 * CSS version of the hero slabs. It shows while the 3D code loads, and stays when
 * the scene cannot or should not run. Fills its positioned parent, the portrait.
 */
export function StaticFallback() {
  return (
    <div aria-hidden className="absolute inset-0 transition-opacity duration-500 in-data-scene-live:opacity-0">
      {slabs.map(({ id, color }, i) => (
        <div key={id} className="absolute inset-0" style={{ rotate: `${(i / SLAB_COUNT) * 360}deg` }}>
          <div
            className="absolute left-1/2 -translate-x-1/2 -top-[27%] h-[52%] -rotate-17 rounded-lg shadow-md"
            style={{ width: `${PETAL_WIDTH * 50}%`, backgroundColor: color }}
          />
        </div>
      ))}
    </div>
  )
}
