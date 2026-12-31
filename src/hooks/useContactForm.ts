import { useEffect, useRef, useState, type ChangeEvent, type KeyboardEvent, type SyntheticEvent } from 'react'
import { contactSchema, firstError, type ContactField, type ContactInput } from '../../shared/contactSchema'
import { ContactError, sendContactMessage } from '../lib/contactClient'
import { emitMessageSent } from '../lib/sceneSignals'
import type { ToastType } from './useToast'

const EMPTY: ContactInput = { name: '', email: '', message: '' }

export function useContactForm(notify: (message: string, type: ToastType) => void) {
  const [values, setValues] = useState(EMPTY)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [website, setWebsite] = useState('')
  const openedAt = useRef(0)

  useEffect(() => {
    openedAt.current = performance.now()
  }, [])

  const submit = async () => {
    if (isSubmitting) return
    const parsed = contactSchema.safeParse(values)
    if (!parsed.success) {
      notify(parsed.error.issues[0]?.message ?? 'Please check the form', 'error')
      return
    }

    setIsSubmitting(true)
    try {
      await sendContactMessage({
        ...parsed.data,
        website,
        elapsedMs: performance.now() - openedAt.current,
      })
      setValues(EMPTY)
      emitMessageSent()
      notify("Message sent successfully! I'll get back to you soon.", 'success')
    } catch (error) {
      notify(
        error instanceof ContactError
          ? error.message
          : 'Failed to send message. Please check your internet connection and try again.',
        'error',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    values,
    isSubmitting,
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
