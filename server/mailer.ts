import type { ContactInput } from '../shared/contactSchema.js'
import type { EmailEnv } from './env.js'

const ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send'
const TIMEOUT_MS = 8000

export type SendEmail = (input: ContactInput) => Promise<void>

export function createMailer(env: EmailEnv): SendEmail {
  return async ({ name, email, message }) => {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      body: JSON.stringify({
        service_id: env.EMAILJS_SERVICE_ID,
        template_id: env.EMAILJS_TEMPLATE_ID,
        user_id: env.EMAILJS_PUBLIC_KEY,
        accessToken: env.EMAILJS_PRIVATE_KEY,
        template_params: {
          from_name: name,
          from_email: email,
          message,
          to_name: 'Ahmed Hassan',
          reply_to: email,
          'reply-to': email,
          timestamp: new Date().toUTCString(),
          subject: `New Portfolio Message from ${name}`,
        },
      }),
    })
    if (!response.ok) throw new Error(`EmailJS responded ${response.status}`)
  }
}
