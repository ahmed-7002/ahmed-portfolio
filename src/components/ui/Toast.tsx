import { X } from 'lucide-react'
import type { ToastState } from '../../hooks/useToast'

interface ToastProps {
  toast: ToastState | null
  onDismiss: () => void
}

const tones = {
  success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
  error: 'bg-red-50 border-red-200 text-red-800',
}

/** The live region stays mounted so screen readers announce every new message. */
export function Toast({ toast, onDismiss }: ToastProps) {
  return (
    <div role="status" aria-live="polite" className="fixed top-20 right-4 z-50 max-w-xs sm:max-w-sm">
      {toast && (
        <div
          // A new key replays the entrance and re-announces a repeated message.
          key={toast.id}
          inert={!toast.open}
          className={`p-4 rounded-2xl shadow-xl border flex items-start gap-3 transition-[translate,opacity,visibility] starting:translate-x-8 starting:opacity-0 ${
            toast.open ? 'duration-400 ease-spring' : 'invisible translate-x-8 opacity-0 duration-200 ease-in'
          } ${tones[toast.type]}`}
        >
          <p className="flex-1 text-caption font-medium">{toast.message}</p>
          <button
            type="button"
            onClick={onDismiss}
            className="p-1 -m-1 rounded-full opacity-70 hover:opacity-100 transition-opacity duration-200 shrink-0"
            aria-label="Dismiss"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
      )}
    </div>
  )
}
