import { useCallback, useEffect, useRef, useState } from 'react'

export type ToastType = 'success' | 'error'

export interface ToastState {
  message: string
  type: ToastType
  id: number
  /** False while the toast animates out. */
  open: boolean
}

const DURATION_MS = 5000

export function useToast() {
  const [toast, setToast] = useState<ToastState | null>(null)
  const timer = useRef<number | undefined>(undefined)

  const close = useCallback(() => setToast((current) => current && { ...current, open: false }), [])

  const dismiss = useCallback(() => {
    window.clearTimeout(timer.current)
    close()
  }, [close])

  const show = useCallback((message: string, type: ToastType) => {
    // Clear first, so an earlier toast's timer cannot close this one.
    window.clearTimeout(timer.current)
    setToast((current) => ({ message, type, id: (current?.id ?? 0) + 1, open: true }))
    timer.current = window.setTimeout(close, DURATION_MS)
  }, [close])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return { toast, show, dismiss }
}
