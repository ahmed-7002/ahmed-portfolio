import avif352 from '../../assets/portrait-352.avif'
import avif528 from '../../assets/portrait-528.avif'
import webp352 from '../../assets/portrait-352.webp'
import webp528 from '../../assets/portrait-528.webp'
import { StaticFallback } from '../../scene3d/StaticFallback'

const SIZES = '(min-width: 768px) 176px, 144px'

export function Portrait({ alt }: { alt: string }) {
  return (
    <div className="mb-10 flex justify-center">
      <div className="relative" data-scene-anchor="portrait">
        <StaticFallback />
        <div className="absolute -inset-4 rounded-full border-2 border-dashed border-stone-200/70 animate-spin-glacial" />
        <div className="absolute -inset-2 rounded-full border border-stone-200/50" />
        <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden shadow-portrait ring-4 ring-white">
          <picture>
            <source type="image/avif" srcSet={`${avif352} 352w, ${avif528} 528w`} sizes={SIZES} />
            <source type="image/webp" srcSet={`${webp352} 352w, ${webp528} 528w`} sizes={SIZES} />
            <img
              src="/portrait-600.jpg"
              alt={alt}
              width={176}
              height={176}
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </picture>
        </div>
        <span className="absolute bottom-1 right-1 md:bottom-2 md:right-2 flex h-4 w-4 items-center justify-center rounded-full bg-white shadow-sm">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
        </span>
      </div>
    </div>
  )
}
