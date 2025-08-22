import { supabaseServer } from "@/services/supabase/server"
import { revalidateJobInfoCache } from "./dbCache"

export type JobInfo = {
  id: string
  title: string | null
  name: string
  experienceLevel: 'junior' | 'mid-level' | 'senior'
  description: string
  userId: string
  createdAt: string
  updatedAt: string
}

export async function insertJobInfo(jobInfo: Omit<JobInfo, 'id' | 'createdAt' | 'updatedAt'>) {
  if (!supabaseServer) throw new Error('Supabase not configured')

  const now = new Date().toISOString()
  
  const { data, error } = await supabaseServer
    .from('job_info')
    .insert({
      ...jobInfo,
      createdAt: now,
      updatedAt: now
    })
    .select('id, userId')
    .single()

  if (error) throw error

  revalidateJobInfoCache(data)

  return data
}

export async function getJobInfo(id: string, userId: string) {
  if (!supabaseServer) throw new Error('Supabase not configured')

  const { data, error } = await supabaseServer
    .from('job_info')
    .select('*')
    .eq('id', id)
    .eq('userId', userId)
    .single()

  if (error && error.code !== 'PGRST116') throw error

  return data as JobInfo | null
}

export async function updateJobInfo(
  id: string,
  jobInfo: Partial<Omit<JobInfo, 'id' | 'createdAt'>>
) {
  if (!supabaseServer) throw new Error('Supabase not configured')

  const { data, error } = await supabaseServer
    .from('job_info')
    .update({
      ...jobInfo,
      updatedAt: new Date().toISOString()
    })
    .eq('id', id)
    .select('id, userId')
    .single()

  if (error) throw error

  revalidateJobInfoCache(data)

  return data
}
