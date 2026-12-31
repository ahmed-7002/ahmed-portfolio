import * as z from 'zod/mini'

const required = z.string().check(z.minLength(1))

const supabaseSchema = z.object({
  SUPABASE_URL: z.url(),
  SUPABASE_SECRET_KEY: required,
  IP_HASH_SECRET: z.string().check(z.minLength(32)),
})

const emailSchema = z.object({
  EMAILJS_SERVICE_ID: required,
  EMAILJS_TEMPLATE_ID: required,
  EMAILJS_PUBLIC_KEY: required,
  EMAILJS_PRIVATE_KEY: required,
})

export type SupabaseEnv = z.infer<typeof supabaseSchema>
export type EmailEnv = z.infer<typeof emailSchema>

/** Each group is null when incomplete, so one service can run without the other. */
export function readEnv(source: NodeJS.ProcessEnv): { supabase: SupabaseEnv | null; email: EmailEnv | null } {
  return {
    supabase: supabaseSchema.safeParse(source).data ?? null,
    email: emailSchema.safeParse(source).data ?? null,
  }
}
