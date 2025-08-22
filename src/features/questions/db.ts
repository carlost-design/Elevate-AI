import { supabaseServer } from "@/services/supabase/server"
import { revalidateQuestionCache } from "./dbCache"

export type Question = {
  id: string
  jobInfoId: string
  text: string
  difficulty: 'easy' | 'medium' | 'hard'
  createdAt: string
  updatedAt: string
}

export async function insertQuestion(
  question: Omit<Question, 'id' | 'createdAt' | 'updatedAt'>
) {
  if (!supabaseServer) throw new Error('Supabase not configured')

  const now = new Date().toISOString()
  
  const { data, error } = await supabaseServer
    .from('questions')
    .insert({
      ...question,
      createdAt: now,
      updatedAt: now
    })
    .select('id, jobInfoId')
    .single()

  if (error) throw error

  revalidateQuestionCache({
    id: data.id,
    jobInfoId: data.jobInfoId,
  })

  return data
}
