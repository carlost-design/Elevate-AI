import { supabase } from '../client'
import { supabaseServer } from '../server'

export type QuestionDifficulty = 'easy' | 'medium' | 'hard'

export type Question = {
  id: string
  jobInfoId: string
  text: string
  difficulty: QuestionDifficulty
  createdAt: string
  updatedAt: string
}

export async function createQuestion(question: Omit<Question, 'id' | 'createdAt' | 'updatedAt'>) {
  if (!supabaseServer) throw new Error('Supabase not configured')
  
  const { data, error } = await supabaseServer
    .from('questions')
    .insert({
      ...question,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getQuestionById(id: string) {
  if (!supabase) throw new Error('Supabase not configured')
  
  const { data, error } = await supabase
    .from('questions')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

export async function getQuestionsByJobInfoId(jobInfoId: string) {
  if (!supabase) throw new Error('Supabase not configured')
  
  const { data, error } = await supabase
    .from('questions')
    .select('*')
    .eq('jobInfoId', jobInfoId)
    .order('createdAt', { ascending: false })

  if (error) throw error
  return data
}

export async function getQuestionsByDifficulty(jobInfoId: string, difficulty: QuestionDifficulty) {
  if (!supabase) throw new Error('Supabase not configured')
  
  const { data, error } = await supabase
    .from('questions')
    .select('*')
    .eq('jobInfoId', jobInfoId)
    .eq('difficulty', difficulty)
    .order('createdAt', { ascending: false })

  if (error) throw error
  return data
}

export async function updateQuestion(id: string, updates: Partial<Omit<Question, 'id' | 'createdAt'>>) {
  if (!supabaseServer) throw new Error('Supabase not configured')
  
  const { data, error } = await supabaseServer
    .from('questions')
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

export async function deleteQuestion(id: string) {
  if (!supabaseServer) throw new Error('Supabase not configured')
  
  const { error } = await supabaseServer
    .from('questions')
    .delete()
    .eq('id', id)

  if (error) throw error
}