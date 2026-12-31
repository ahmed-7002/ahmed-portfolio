import { contactRequestSchema } from '../shared/contactSchema.js'
import type { ContactRepository } from './contactRepository.js'
import type { SendEmail } from './mailer.js'

const MAX_BODY_BYTES = 32_768
const MIN_FILL_MS = 2000

export interface ContactDeps {
  repository: ContactRepository | null
  sendEmail: SendEmail | null
  /** Receives operational errors only, never visitor data. */
  logError: (message: string) => void
}

function reply(status: number, error?: string): Response {
  return Response.json(error ? { ok: false, error } : { ok: true }, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  })
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin')
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  if (!origin || !host) return false
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

async function readJson(request: Request): Promise<unknown> {
  const body = await request.text()
  if (new TextEncoder().encode(body).length > MAX_BODY_BYTES) return undefined
  try {
    return JSON.parse(body)
  } catch {
    return undefined
  }
}

export async function handleContact(request: Request, deps: ContactDeps): Promise<Response> {
  const { repository, sendEmail, logError } = deps
  const report = (error: unknown) => logError(error instanceof Error ? error.message : 'Unknown error')

  if (!isSameOrigin(request)) return reply(403, 'Request not allowed.')
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return reply(415, 'Unsupported content type.')
  }
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY_BYTES) {
    return reply(413, 'Message is too large.')
  }

  const parsed = contactRequestSchema.safeParse(await readJson(request))
  if (!parsed.success) return reply(400, parsed.error.issues[0]?.message ?? 'Please check the form.')

  const { website, elapsedMs, ...input } = parsed.data
  // Bots fill the hidden field. Report success so they do not adapt.
  if (website) return reply(200)
  if (elapsedMs < MIN_FILL_MS) return reply(400, 'That was quick! Please wait a moment and try again.')

  if (!repository && !sendEmail) {
    logError('Contact form is not configured: set the Supabase or EmailJS variables.')
    return reply(503, 'The contact form is unavailable right now. Please try again later.')
  }

  // Saving and emailing are independent: the message counts as received if either works.
  let savedId: string | null = null
  if (repository) {
    // Vercel overwrites these headers, so visitors cannot spoof them.
    const ip =
      request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
    try {
      savedId = await repository.save(input, ip)
      if (savedId === null) return reply(429, 'Too many messages. Please try again in an hour.')
    } catch (error) {
      report(error)
    }
  }

  let emailed = false
  if (sendEmail) {
    try {
      await sendEmail(input)
      emailed = true
    } catch (error) {
      report(error)
    }
    if (repository && savedId) {
      await repository.setEmailStatus(savedId, emailed ? 'sent' : 'failed').catch(report)
    }
  }

  return savedId || emailed
    ? reply(200)
    : reply(502, 'Failed to send message. Please try again in a moment.')
}
