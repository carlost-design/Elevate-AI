import { createClient } from '@supabase/supabase-js'
import { env } from '@/data/env/server'

export const supabaseServer = env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY
  ? createClient(
      env.SUPABASE_URL,
      env.SUPABASE_SERVICE_ROLE_KEY,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    )
  : null

export const supabaseAdmin = env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY
  ? createClient(
      env.SUPABASE_URL,
      env.SUPABASE_SERVICE_ROLE_KEY
    )
  : null