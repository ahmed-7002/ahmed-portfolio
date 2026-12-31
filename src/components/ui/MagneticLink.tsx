import type { ReactNode } from 'react'
import { useMagnetic } from '../../hooks/useMagnetic'

interface MagneticLinkProps {
  href: string
  download?: string
  children: ReactNode
}

/** Primary call to action. The label shifts further than the button, which adds depth. */
export function MagneticLink({ href, download, children }: MagneticLinkProps) {
  const magnetic = useMagnetic<HTMLSpanElement>()
  return (
    <span {...magnetic} className="magnetic inline-block">
      <a
        href={href}
        download={download}
        className="magnetic-outer flex items-center h-12 px-6 rounded-2xl bg-stone-800 text-white text-caption font-semibold shadow-md hover:bg-stone-700 hover:shadow-lg"
      >
        <span className="magnetic-inner inline-flex items-center gap-2">{children}</span>
      </a>
    </span>
  )
}
