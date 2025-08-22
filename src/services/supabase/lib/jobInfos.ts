import { supabase } from '../client'
import { supabaseServer } from '../server'

export type ExperienceLevel = 'junior' | 'mid-level' | 'senior'

export type JobInfo = {
  id: string
  title: string | null
  name: string
  experienceLevel: ExperienceLevel
  description: string
  userId: string
  createdAt: string
  updatedAt: string
}

export async function createJobInfo(jobInfo: Omit<JobInfo, 'id' | 'createdAt' | 'updatedAt'>) {
  if (!supabaseServer) throw new Error('Supabase not configured')
  
  const { data, error } = await supabaseServer
    .from('job_info')
    .insert({
      ...jobInfo,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getJobInfoById(id: string) {
  if (!supabase) throw new Error('Supabase not configured')
  
  const { data, error } = await supabase
    .from('job_info')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

export async function getJobInfosByUserId(userId: string) {
  if (!supabase) throw new Error('Supabase not configured')
  
  const { data, error } = await supabase
    .from('job_info')
    .select('*')
    .eq('userId', userId)
    .order('createdAt', { ascending: false })

  if (error) throw error
  return data
}

export async function getJobInfoWithRelations(id: string) {
  if (!supabase) throw new Error('Supabase not configured')
  
  const { data, error } = await supabase
    .from('job_info')
    .select(`
      *,
      questions (*),
      interviews (*)
    `)
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

export async function updateJobInfo(id: string, updates: Partial<Omit<JobInfo, 'id' | 'createdAt'>>) {
  if (!supabaseServer) throw new Error('Supabase not configured')
  
  const { data, error } = await supabaseServer
    .from('job_info')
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

export async function deleteJobInfo(id: string) {
  if (!supabaseServer) throw new Error('Supabase not configured')
  
  const { error } = await supabaseServer
    .from('job_info')
    .delete()
    .eq('id', id)

  if (error) throw error
}