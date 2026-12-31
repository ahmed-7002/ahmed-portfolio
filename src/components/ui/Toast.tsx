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
        <div className={`p-4 rounded-2xl shadow-xl border flex items-start gap-3 ${tones[toast.type]}`}>
          <p className="flex-1 text-sm font-medium leading-relaxed">{toast.message}</p>
          <button
            type="button"
            onClick={onDismiss}
            className="text-current opacity-60 hover:opacity-100 transition-opacity shrink-0 mt-0.5"
            aria-label="Dismiss"
          >
            <X className="w-4 h-4" aria-hidden />
          </button>
        </div>
      )}
    </div>
  )
}
