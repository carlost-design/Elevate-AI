import { supabaseServer } from "@/services/supabase/server"
import { revalidateUserCache } from "./dbCache"

export type User = {
  id: string
  name: string
  email: string
  imageUrl: string
  createdAt: string
  updatedAt: string
}

export async function upsertUser(user: Omit<User, 'createdAt' | 'updatedAt'>) {
  if (!supabaseServer) throw new Error('Supabase not configured')

  const now = new Date().toISOString()
  
  const { error } = await supabaseServer
    .from('users')
    .upsert({
      ...user,
      createdAt: now,
      updatedAt: now
    })

  if (error) throw error
  revalidateUserCache(user.id)
}

export async function deleteUser(id: string) {
  if (!supabaseServer) throw new Error('Supabase not configured')

  const { error } = await supabaseServer
    .from('users')
    .delete()
    .eq('id', id)

  if (error) throw error
  revalidateUserCache(id)
}
