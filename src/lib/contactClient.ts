import type { ContactRequest } from '../../shared/contactSchema'

/** An error whose message is safe to show to the visitor. */
export class ContactError extends Error {}

export async function sendContactMessage(input: ContactRequest): Promise<void> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  if (response.ok) return

  const body = (await response.json().catch(() => null)) as { error?: unknown } | null
  throw new ContactError(
    typeof body?.error === 'string' ? body.error : 'Failed to send message. Please try again in a moment.',
  )
}
