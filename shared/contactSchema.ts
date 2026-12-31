import * as z from 'zod/mini'

// Zod compiles validators with `new Function` by default, which a strict CSP blocks.
z.config({ jitless: true })

export const contactSchema = z.object({
  name: z.string('Name is required!').check(
    z.trim(),
    z.minLength(1, 'Name is required!'),
    z.maxLength(100, 'Name must be 100 characters or fewer'),
    // Any script, plus the punctuation real names use. No line breaks: this reaches an email subject.
    z.regex(/^[\p{L}\p{M} .'’-]+$/u, 'Name can only contain letters, spaces, hyphens and apostrophes'),
  ),
  email: z.string('Email is required!').check(
    z.trim(),
    z.minLength(1, 'Email is required!'),
    z.maxLength(254, 'Email must be 254 characters or fewer'),
    z.regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email address'),
  ),
  message: z.string('Message cannot be empty!').check(
    z.trim(),
    z.minLength(1, 'Message cannot be empty!'),
    z.maxLength(5000, 'Message must be 5000 characters or fewer'),
  ),
})

/** What the browser posts: the form plus two spam signals. */
export const contactRequestSchema = z.extend(contactSchema, {
  website: z.string(),
  elapsedMs: z.number().check(z.nonnegative()),
})

export type ContactInput = z.infer<typeof contactSchema>
export type ContactRequest = z.infer<typeof contactRequestSchema>
export type ContactField = keyof ContactInput

export function firstError(field: ContactField, value: string): string | null {
  const result = contactSchema.shape[field].safeParse(value)
  return result.success ? null : (result.error.issues[0]?.message ?? 'Invalid value')
}
