import { useEffect, useRef, useState, type ChangeEvent, type KeyboardEvent, type SyntheticEvent } from 'react'
import { contactSchema, firstError, type ContactField, type ContactInput } from '../../shared/contactSchema'
import { ContactError, sendContactMessage } from '../lib/contactClient'
import { emitMessageSent } from '../lib/sceneSignals'
import type { ToastType } from './useToast'

export type SubmitStatus = 'idle' | 'sending' | 'sent'

const SENT_MS = 2000
const EMPTY: ContactInput = { name: '', email: '', message: '' }

export function useContactForm(notify: (message: string, type: ToastType) => void) {
  const [values, setValues] = useState(EMPTY)
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [website, setWebsite] = useState('')
  const openedAt = useRef(0)

  useEffect(() => {
    if (status !== 'sent') return
    const timer = window.setTimeout(() => setStatus('idle'), SENT_MS)
    return () => window.clearTimeout(timer)
  }, [status])

  useEffect(() => {
    openedAt.current = performance.now()
  }, [])

  const submit = async () => {
    if (status !== 'idle') return
    const parsed = contactSchema.safeParse(values)
    if (!parsed.success) {
      notify(parsed.error.issues[0]?.message ?? 'Please check the form', 'error')
      return
    }

    setStatus('sending')
    try {
      await sendContactMessage({
        ...parsed.data,
        website,
        elapsedMs: performance.now() - openedAt.current,
      })
      setStatus('sent')
      setValues(EMPTY)
      emitMessageSent()
      notify("Message sent successfully! I'll get back to you soon.", 'success')
    } catch (error) {
      setStatus('idle')
      notify(
        error instanceof ContactError
          ? error.message
          : 'Failed to send message. Please check your internet connection and try again.',
        'error',
      )
    }
  }

  return {
    values,
    status,
    honeypot: { value: website, onChange: (event: ChangeEvent<HTMLInputElement>) => setWebsite(event.target.value) },
    /** Inline errors appear only once a field has content, as on the original form. */
    errorFor: (field: ContactField) => (values[field] ? firstError(field, values[field]) : null),
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = event.target
      setValues((previous) => ({ ...previous, [name]: value }))
    },
    onSubmit: (event: SyntheticEvent) => {
      event.preventDefault()
      void submit()
    },
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
        event.preventDefault()
        void submit()
      }
    },
  }
}
