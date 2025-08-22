"use server"

import { cacheTag } from "next/dist/server/use-cache/cache-tag"
import { getUserIdTag } from "./dbCache"
import { supabaseServer } from "@/services/supabase/server"

export async function getUser(id: string) {
  "use cache"
  cacheTag(getUserIdTag(id))

  console.log("🔍 Looking for user:", id)

  if (!supabaseServer) {
    console.log("❌ Supabase not configured")
    throw new Error('Supabase not configured')
  }

  const { data, error } = await supabaseServer
    .from('users')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.log("❌ Error fetching user:", error.message, error.code)
    if (error.code !== 'PGRST116') throw error
  }

  console.log("👤 User found:", data ? "✅" : "❌")
  return data
}
