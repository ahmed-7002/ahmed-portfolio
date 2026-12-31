import { createHmac } from 'node:crypto'
import { createClient } from '@supabase/supabase-js'
import type { ContactInput } from '../shared/contactSchema.js'
import type { SupabaseEnv } from './env.js'

const TIMEOUT_MS = 5000

export interface ContactRepository {
  /** Returns the new id, or null when the sender is over the rate limit. */
  save(input: ContactInput, ip: string): Promise<string | null>
  setEmailStatus(id: string, status: 'sent' | 'failed'): Promise<void>
}

export function createContactRepository(env: SupabaseEnv): ContactRepository {
  const client = createClient(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  return {
    async save({ name, email, message }, ip) {
      const ipHash = createHmac('sha256', env.IP_HASH_SECRET).update(ip).digest('hex')
      const result = await client
        .rpc('submit_contact_message', {
          p_name: name,
          p_email: email,
          p_message: message,
          p_ip_hash: ipHash,
        })
        .abortSignal(AbortSignal.timeout(TIMEOUT_MS))
      if (result.error) throw new Error(`Supabase save failed (${result.error.code})`)
      return result.data as string | null
    },
    async setEmailStatus(id, status) {
      const { error } = await client
        .from('contact_messages')
        .update({ email_status: status })
        .eq('id', id)
        .abortSignal(AbortSignal.timeout(TIMEOUT_MS))
      if (error) throw new Error(`Supabase status update failed (${error.code})`)
    },
  }
}
