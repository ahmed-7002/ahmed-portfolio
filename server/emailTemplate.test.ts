import { describe, expect, it } from 'vitest'
import { renderContactEmail } from './emailTemplate.js'

const input = { name: "Zoë O'Neil", email: 'zoe@example.org', message: 'Line one\nLine two' }

describe('renderContactEmail', () => {
  it('escapes everything the visitor typed', () => {
    const { html } = renderContactEmail({
      name: '<img src=x onerror=alert(1)>',
      email: '"><script>alert(1)</script>@evil.test',
      message: '<a href="https://evil.test">Click</a>',
    })
    expect(html).not.toMatch(/<script|<img|href="https:\/\/evil/i)
    expect(html).toContain('&lt;a href=&quot;https://evil.test&quot;&gt;')
  })

  it('stops an address from adding extra mail headers to the reply link', () => {
    const { html } = renderContactEmail({ ...input, email: 'a@b.co?bcc=c@d.co&body=hi' })
    expect(html).toContain('href="mailto:a@b.co%3Fbcc%3Dc@d.co%26body%3Dhi?subject=')
  })

  it('keeps line breaks and includes a plain-text version', () => {
    const { html, text } = renderContactEmail(input)
    expect(html).toContain('Line one<br>Line two')
    expect(text).toContain(input.message)
  })
})
