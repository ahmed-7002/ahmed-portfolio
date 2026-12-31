import { createTransport, type Transporter } from 'nodemailer'
import type { ContactInput } from '../shared/contactSchema.js'
import type { EmailEnv } from './env.js'

const TIMEOUT_MS = 8000

export type SendEmail = (input: ContactInput) => Promise<void>

export function createGmailTransport(env: EmailEnv): Transporter {
  return createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    // Google displays app passwords in groups of four; the spaces are not part of them.
    auth: { user: env.GMAIL_USER, pass: env.GMAIL_APP_PASSWORD.replace(/\s/g, '') },
    connectionTimeout: TIMEOUT_MS,
    greetingTimeout: TIMEOUT_MS,
    socketTimeout: TIMEOUT_MS,
  })
}

export function createMailer(env: EmailEnv, transport: Transporter = createGmailTransport(env)): SendEmail {
  return async ({ name, email, message }) => {
    try {
      await transport.sendMail({
        // Gmail only sends as the signed-in account, so the visitor goes in Reply-To.
        from: { name: 'Portfolio contact form', address: env.GMAIL_USER },
        to: env.CONTACT_TO_EMAIL ?? env.GMAIL_USER,
        replyTo: { name, address: email },
        subject: `New Portfolio Message from ${name}`,
        // Plain text only, so nothing a visitor types can be rendered as HTML.
        text: `Name: ${name}\nEmail: ${email}\n\n${message}\n`,
      })
    } catch (error) {
      // SMTP errors can quote addresses. Pass on the code alone, to keep visitor data out of logs.
      const code = (error as { code?: unknown }).code
      throw new Error(`Gmail SMTP failed (${typeof code === 'string' ? code : 'unknown'})`)
    }
  }
}
