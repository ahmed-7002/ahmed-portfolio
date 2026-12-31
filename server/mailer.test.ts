import { createTransport, type Transporter } from 'nodemailer'
import { describe, expect, it, vi } from 'vitest'
import { readEnv } from './env.js'
import { createMailer } from './mailer.js'

const env = { GMAIL_USER: 'owner@example.com', GMAIL_APP_PASSWORD: 'abcd efgh ijkl mnop' }
const input = { name: 'José O’Brien', email: 'jose@example.org', message: '<b>Hello</b>' }

interface SentMail {
  from: { address: string }
  to: { address: string }[]
  replyTo: { address: string; name: string }[]
  subject: string
  text: string
  html?: string
}

async function sentWith(mailEnv: Parameters<typeof createMailer>[0]): Promise<SentMail> {
  const transport = createTransport({ jsonTransport: true })
  const send = vi.spyOn(transport, 'sendMail')
  await createMailer(mailEnv, transport)(input)
  const info = (await send.mock.results[0]!.value) as { message: string }
  return JSON.parse(info.message) as SentMail
}

describe('createMailer', () => {
  it('sends HTML and plain text from the owner with the visitor as Reply-To', async () => {
    const mail = await sentWith(env)
    expect(mail.from.address).toBe(env.GMAIL_USER)
    expect(mail.to[0]?.address).toBe(env.GMAIL_USER)
    expect(mail.replyTo[0]).toEqual({ address: input.email, name: input.name })
    expect(mail.subject).toBe(`New Portfolio Message from ${input.name}`)
    expect(mail.text).toContain(input.message)
    expect(mail.html).toContain('&lt;b&gt;Hello&lt;/b&gt;')
  })

  it('delivers to CONTACT_TO_EMAIL when set', async () => {
    const mail = await sentWith({ ...env, CONTACT_TO_EMAIL: 'inbox@example.com' })
    expect(mail.to[0]?.address).toBe('inbox@example.com')
  })

  it('keeps addresses out of the errors it throws', async () => {
    const failure = Object.assign(new Error(`rejected ${input.email}`), { code: 'EENVELOPE' })
    const transport = { sendMail: vi.fn().mockRejectedValue(failure) } as unknown as Transporter
    await expect(createMailer(env, transport)(input)).rejects.toThrow('Gmail SMTP failed (EENVELOPE)')
  })
})

describe('readEnv', () => {
  it('treats a blank CONTACT_TO_EMAIL as unset and incomplete groups as off', () => {
    expect(readEnv({ ...env, CONTACT_TO_EMAIL: '' }).email).toEqual(env)
    expect(readEnv({ GMAIL_USER: env.GMAIL_USER }).email).toBeNull()
  })
})
