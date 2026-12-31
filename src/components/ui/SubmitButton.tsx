import { Check, Mail } from 'lucide-react'
import type { SubmitStatus } from '../../hooks/useContactForm'

const labels: Record<SubmitStatus, string> = {
  idle: 'Send Message',
  sending: 'Sending…',
  sent: 'Sent',
}

/**
 * `sending` eases towards 90% because the server reports no real progress; `sent` completes
 * the bar. After a failure the bar drains back to empty.
 */
const fills: Record<SubmitStatus, string> = {
  idle: 'scale-x-0 opacity-0 duration-300 ease-out',
  sending: 'scale-x-90 opacity-100 duration-[6s] ease-progress',
  sent: 'scale-x-100 opacity-100 duration-200 ease-out',
}

export function SubmitButton({ status }: { status: SubmitStatus }) {
  const busy = status !== 'idle'
  return (
    <button
      type="submit"
      // Not `disabled`, which would drop keyboard focus. The form ignores repeat submits.
      aria-disabled={busy}
      className={`group relative w-full h-14 overflow-hidden rounded-xl text-white text-body font-semibold shadow-md transition-[background-color,box-shadow,scale] duration-200 ${
        busy ? 'bg-stone-600 cursor-default' : 'bg-stone-800 hover:bg-stone-700 hover:shadow-lg active:scale-98'
      }`}
    >
      <span
        aria-hidden
        className={`absolute inset-0 origin-left bg-stone-800 transition-[scale,opacity] ${fills[status]}`}
      />
      <span key={status} className="relative flex items-center justify-center gap-2 animate-label-in">
        {labels[status]}
        {status === 'idle' && (
          <Mail className="size-4 group-hover:translate-x-1 transition-transform duration-200" aria-hidden />
        )}
        {status === 'sent' && <Check className="size-5" aria-hidden />}
      </span>
    </button>
  )
}
