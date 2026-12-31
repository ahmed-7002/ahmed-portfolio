const petals = [
  'rotate-0 *:bg-rule',
  'rotate-72 *:bg-stone-800',
  'rotate-144 *:bg-butter',
  'rotate-216 *:bg-page',
  'rotate-288 *:bg-dot',
]

/**
 * CSS version of the hero slabs. It shows while the 3D code loads, and stays when
 * the scene cannot or should not run. Fills its positioned parent, the portrait.
 */
export function StaticFallback() {
  return (
    <div aria-hidden className="absolute inset-0 transition-opacity duration-500 in-data-scene-live:opacity-0">
      {petals.map((petal) => (
        <div key={petal} className={`absolute inset-0 ${petal}`}>
          <div className="absolute left-[27.5%] -top-[27%] w-[45%] h-[52%] -rotate-17 rounded-lg shadow-md" />
        </div>
      ))}
    </div>
  )
}
