import { supabase } from '../client'
import { supabaseServer } from '../server'

export type Interview = {
  id: string
  jobInfoId: string
  duration: string
  humeChatId: string | null
  feedback: string | null
  createdAt: string
  updatedAt: string
}

export async function createInterview(interview: Omit<Interview, 'id' | 'createdAt' | 'updatedAt'>) {
  if (!supabaseServer) throw new Error('Supabase not configured')
  
  const { data, error } = await supabaseServer
    .from('interviews')
    .insert({
      ...interview,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getInterviewById(id: string) {
  if (!supabase) throw new Error('Supabase not configured')
  
  const { data, error } = await supabase
    .from('interviews')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

export async function getInterviewsByJobInfoId(jobInfoId: string) {
  if (!supabase) throw new Error('Supabase not configured')
  
  const { data, error } = await supabase
    .from('interviews')
    .select('*')
    .eq('jobInfoId', jobInfoId)
    .order('createdAt', { ascending: false })

  if (error) throw error
  return data
}

export async function updateInterview(id: string, updates: Partial<Omit<Interview, 'id' | 'createdAt'>>) {
  if (!supabaseServer) throw new Error('Supabase not configured')
  
  const { data, error } = await supabaseServer
    .from('interviews')
    .update({
      ...updates,
      updatedAt: new Date().toISOString()
    })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteInterview(id: string) {
  if (!supabaseServer) throw new Error('Supabase not configured')
  
  const { error } = await supabaseServer
    .from('interviews')
    .delete()
    .eq('id', id)

  if (error) throw error
}