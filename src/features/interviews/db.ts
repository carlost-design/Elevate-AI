import { supabaseServer } from "@/services/supabase/server"
import { revalidateInterviewCache } from "./dbCache"

export type Interview = {
  id: string
  jobInfoId: string
  duration: string
  humeChatId: string | null
  feedback: string | null
  createdAt: string
  updatedAt: string
}

export async function insertInterview(
  interview: Omit<Interview, 'id' | 'createdAt' | 'updatedAt'>
) {
  if (!supabaseServer) throw new Error('Supabase not configured')

  const now = new Date().toISOString()
  
  const { data, error } = await supabaseServer
    .from('interviews')
    .insert({
      ...interview,
      createdAt: now,
      updatedAt: now
    })
    .select('id, jobInfoId')
    .single()

  if (error) throw error

  revalidateInterviewCache(data)

  return data
}

export async function updateInterview(
  id: string,
  interview: Partial<Omit<Interview, 'id' | 'createdAt'>>
) {
  if (!supabaseServer) throw new Error('Supabase not configured')

  const { data, error } = await supabaseServer
    .from('interviews')
    .update({
      ...interview,
      updatedAt: new Date().toISOString()
    })
    .eq('id', id)
    .select('id, jobInfoId')
    .single()

  if (error) throw error

  revalidateInterviewCache(data)

  return data
}
