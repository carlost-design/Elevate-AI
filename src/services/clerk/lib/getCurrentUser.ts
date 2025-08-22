import { supabaseServer } from "@/services/supabase/server"
import { getUserIdTag } from "@/features/users/dbCache"
import { auth } from "@clerk/nextjs/server"
import { cacheTag } from "next/dist/server/use-cache/cache-tag"

export async function getCurrentUser({ allData = false } = {}) {
  const { userId, redirectToSignIn } = await auth()

  return {
    userId,
    redirectToSignIn,
    user: allData && userId != null ? await getUser(userId) : undefined,
  }
}

async function getUser(id: string) {
  "use cache"
  cacheTag(getUserIdTag(id))

  console.log("🔍 getCurrentUser: Looking for user:", id)

  if (!supabaseServer) {
    console.log("❌ getCurrentUser: Supabase not configured")
    throw new Error('Supabase not configured')
  }

  const { data, error } = await supabaseServer
    .from('users')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.log("❌ getCurrentUser: Error fetching user:", error.message, error.code)
    if (error.code !== 'PGRST116') throw error
  }

  console.log("👤 getCurrentUser: User found:", data ? "✅" : "❌")
  return data
}
