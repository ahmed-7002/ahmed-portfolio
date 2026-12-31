import { describe, expect, it, vi } from 'vitest'
import { handleContact, type ContactDeps } from './contactService.js'

const valid = {
  name: 'José O’Brien-Smith',
  email: 'jose@example.com',
  message: 'Hello',
  website: '',
  elapsedMs: 9000,
}

function post(body: unknown, headers: Record<string, string> = {}): Request {
  return new Request('https://site.test/api/contact', {
    method: 'POST',
    headers: {
      host: 'site.test',
      origin: 'https://site.test',
      'content-type': 'application/json',
      'x-real-ip': '203.0.113.7',
      ...headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

function setup(overrides: Partial<ContactDeps> = {}) {
  const save = vi.fn().mockResolvedValue('id-1')
  const setEmailStatus = vi.fn().mockResolvedValue(undefined)
  const sendEmail = vi.fn().mockResolvedValue(undefined)
  const logError = vi.fn()
  const deps: ContactDeps = { repository: { save, setEmailStatus }, sendEmail, logError, ...overrides }
  return { deps, save, setEmailStatus, sendEmail, logError }
}

describe('handleContact', () => {
  it('saves and emails a valid message without the spam signals', async () => {
    const t = setup()
    const response = await handleContact(post({ ...valid, name: `  ${valid.name} ` }), t.deps)
    expect(response.status).toBe(200)
    const input = { name: valid.name, email: valid.email, message: valid.message }
    expect(t.save).toHaveBeenCalledWith(input, '203.0.113.7')
    expect(t.sendEmail).toHaveBeenCalledWith(input)
    expect(t.setEmailStatus).toHaveBeenCalledWith('id-1', 'sent')
  })

  it.each([
    ['another origin', post(valid, { origin: 'https://evil.test' }), 403],
    ['an opaque origin', post(valid, { origin: 'null' }), 403],
    ['a form content type', post(valid, { 'content-type': 'text/plain' }), 415],
    ['malformed JSON', post('{'), 400],
    ['an oversized body', post('x'.repeat(40_000)), 400],
    ['a declared oversized body', post(valid, { 'content-length': '40000' }), 413],
    ['an invalid email', post({ ...valid, email: 'nope' }), 400],
    ['a line break in the name', post({ ...valid, name: 'A\nBcc: x' }), 400],
    ['a too-fast submission', post({ ...valid, elapsedMs: 50 }), 400],
  ])('rejects %s', async (_label, request, status) => {
    const t = setup()
    expect((await handleContact(request, t.deps)).status).toBe(status)
    expect(t.save).not.toHaveBeenCalled()
    expect(t.sendEmail).not.toHaveBeenCalled()
  })

  it('silently drops honeypot submissions', async () => {
    const t = setup()
    expect((await handleContact(post({ ...valid, website: 'spam' }), t.deps)).status).toBe(200)
    expect(t.save).not.toHaveBeenCalled()
    expect(t.sendEmail).not.toHaveBeenCalled()
  })

  it('returns 429 and sends no email when rate limited', async () => {
    const t = setup()
    t.save.mockResolvedValue(null)
    expect((await handleContact(post(valid), t.deps)).status).toBe(429)
    expect(t.sendEmail).not.toHaveBeenCalled()
  })

  it('still succeeds when only one of saving and emailing works', async () => {
    const noDb = setup()
    noDb.save.mockRejectedValue(new Error('paused'))
    expect((await handleContact(post(valid), noDb.deps)).status).toBe(200)

    const noMail = setup()
    noMail.sendEmail.mockRejectedValue(new Error('down'))
    expect((await handleContact(post(valid), noMail.deps)).status).toBe(200)
    expect(noMail.setEmailStatus).toHaveBeenCalledWith('id-1', 'failed')
  })

  it('returns a generic error and logs no visitor data when both fail', async () => {
    const t = setup()
    t.save.mockRejectedValue(new Error('db secret detail'))
    t.sendEmail.mockRejectedValue(new Error('mail secret detail'))
    const response = await handleContact(post(valid), t.deps)
    expect(response.status).toBe(502)
    expect(await response.text()).not.toContain('secret')
    expect(JSON.stringify(t.logError.mock.calls)).not.toContain(valid.email)
  })

  it('returns 503 when nothing is configured', async () => {
    const t = setup({ repository: null, sendEmail: null })
    expect((await handleContact(post(valid), t.deps)).status).toBe(503)
  })
})
