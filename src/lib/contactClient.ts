import emailjs from '@emailjs/browser'
import type { ContactInput } from '../../shared/contactSchema'

const SERVICE_ID = 'service_roj5d4k'
const TEMPLATE_ID = 'template_5puj027'
const PUBLIC_KEY = '-czBpf2z7mlwhzq6U'

/** An error whose message is safe to show to the visitor. */
export class ContactError extends Error {}

export async function sendContactMessage({ name, email, message }: ContactInput): Promise<void> {
  try {
    await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        from_name: name,
        from_email: email,
        message,
        to_name: 'Ahmed Hassan',
        reply_to: email,
        timestamp: new Date().toLocaleString(),
        subject: `New Portfolio Message from ${name}`,
        'reply-to': email,
      },
      PUBLIC_KEY,
    )
  } catch {
    throw new ContactError('Failed to send message. Please try again in a moment.')
  }
}
