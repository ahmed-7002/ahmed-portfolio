import * as z from 'zod/mini'

const required = z.string().check(z.minLength(1))

const supabaseSchema = z.object({
  SUPABASE_URL: z.url(),
  SUPABASE_SECRET_KEY: required,
  IP_HASH_SECRET: z.string().check(z.minLength(32)),
})

const emailSchema = z.object({
  GMAIL_USER: z.email(),
  GMAIL_APP_PASSWORD: required,
  /** Where messages are delivered. Defaults to GMAIL_USER. */
  CONTACT_TO_EMAIL: z.optional(z.email()),
})

export type SupabaseEnv = z.infer<typeof supabaseSchema>
export type EmailEnv = z.infer<typeof emailSchema>

/** Each group is null when incomplete, so one service can run without the other. */
export function readEnv(source: NodeJS.ProcessEnv): { supabase: SupabaseEnv | null; email: EmailEnv | null } {
  // A variable left blank in Vercel or .env arrives as an empty string.
  const values = Object.fromEntries(Object.entries(source).filter(([, value]) => value))
  return {
    supabase: supabaseSchema.safeParse(values).data ?? null,
    email: emailSchema.safeParse(values).data ?? null,
  }
}
