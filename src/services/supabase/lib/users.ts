import { supabase } from '../client'
import { supabaseServer } from '../server'

export type User = {
  id: string
  name: string
  email: string
  imageUrl: string
  createdAt: string
  updatedAt: string
}

export async function createUser(user: Omit<User, 'createdAt' | 'updatedAt'>) {
  if (!supabaseServer) throw new Error('Supabase not configured')
  
  const { data, error } = await supabaseServer
    .from('users')
    .insert({
      ...user,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getUserById(id: string) {
  if (!supabase) throw new Error('Supabase not configured')
  
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

export async function getUserByEmail(email: string) {
  if (!supabase) throw new Error('Supabase not configured')
  
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .single()

  if (error) throw error
  return data
}

export async function updateUser(id: string, updates: Partial<Omit<User, 'id' | 'createdAt'>>) {
  if (!supabaseServer) throw new Error('Supabase not configured')
  
  const { data, error } = await supabaseServer
    .from('users')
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