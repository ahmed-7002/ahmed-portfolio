import { createContactRepository } from '../server/contactRepository.js'
import { handleContact } from '../server/contactService.js'
import { readEnv } from '../server/env.js'
import { createMailer } from '../server/mailer.js'

const env = readEnv(process.env)
const deps = {
  repository: env.supabase && createContactRepository(env.supabase),
  sendEmail: env.email && createMailer(env.email),
  logError: (message: string) => console.error(`[contact] ${message}`),
}

// Only POST is exported, so Vercel answers other methods with 405.
export function POST(request: Request): Promise<Response> {
  return handleContact(request, deps)
}
