import type { ContactInput } from '../shared/contactSchema.js'

const SITE_URL = 'https://ahmed-portfolio-two.vercel.app'

/** The site palette from src/styles/theme.css. Email apps need literal colours. */
const color = {
  sand: '#f4ede0',
  page: '#fafaf7',
  card: '#ffffff',
  rule: '#d4a96a',
  border: '#e7e5e4',
  ink: '#292524',
  text: '#57534e',
  muted: '#78716c',
  accent: '#92400e',
}
const sans = "'DM Sans',-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"
const serif = "'Playfair Display',Georgia,'Times New Roman',serif"

const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }

/** Everything a visitor typed must pass through this before it reaches the HTML. */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => entities[character] ?? character)
}

function detailRow(label: string, value: string): string {
  return `<tr>
<td style="padding:4px 16px 4px 0;font:600 14px/24px ${sans};color:${color.muted};white-space:nowrap;vertical-align:top;">${label}</td>
<td style="padding:4px 0;font:400 16px/24px ${sans};color:${color.ink};word-break:break-word;">${value}</td>
</tr>`
}

export interface ContactEmail {
  subject: string
  text: string
  html: string
}

/** Tables and inline styles only: Gmail and Outlook ignore most modern CSS. */
export function renderContactEmail({ name, email, message }: ContactInput): ContactEmail {
  const subject = `New Portfolio Message from ${name}`
  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const replyHref = escapeHtml(
    `mailto:${encodeURIComponent(email).replaceAll('%40', '@')}?subject=${encodeURIComponent('Re: your message to Ahmed Hassan')}`,
  )
  const preview = escapeHtml(message.replace(/\s+/g, ' ').slice(0, 120))

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:${color.sand};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${preview}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${color.sand}">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">
<tr><td align="center" style="padding:0 0 24px;font:700 20px/28px ${serif};color:${color.ink};">Ahmed Hassan</td></tr>
<tr><td bgcolor="${color.card}" style="background-color:${color.card};border:1px solid ${color.border};border-top:4px solid ${color.rule};border-radius:16px;padding:32px 24px;">
<p style="margin:0 0 8px;font:600 13px/20px ${sans};letter-spacing:2px;text-transform:uppercase;color:${color.accent};">Portfolio contact form</p>
<h1 style="margin:0 0 24px;font:700 28px/36px ${serif};color:${color.ink};word-break:break-word;">New message from ${safeName}</h1>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 24px;">
${detailRow('Name', safeName)}
${detailRow('Email', `<a href="${replyHref}" style="color:${color.accent};text-decoration:underline;">${safeEmail}</a>`)}
</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 24px;">
<tr><td bgcolor="${color.page}" style="background-color:${color.page};border:1px solid ${color.border};border-radius:12px;padding:20px 24px;font:400 16px/26px ${sans};color:${color.text};word-break:break-word;">${escapeHtml(message).replace(/\r\n|\r|\n/g, '<br>')}</td></tr>
</table>
<table role="presentation" cellpadding="0" cellspacing="0" border="0">
<tr><td bgcolor="${color.ink}" style="background-color:${color.ink};border-radius:12px;">
<a href="${replyHref}" style="display:inline-block;padding:14px 28px;font:600 16px/20px ${sans};color:#ffffff;text-decoration:none;word-break:break-word;">Reply to ${safeName}</a>
</td></tr>
</table>
</td></tr>
<tr><td align="center" style="padding:24px 16px 0;font:400 13px/20px ${sans};color:${color.text};">Sent from the contact form on <a href="${SITE_URL}" style="color:${color.accent};">your portfolio</a>.</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`

  return { subject, html, text: `Name: ${name}\nEmail: ${email}\n\n${message}\n` }
}
