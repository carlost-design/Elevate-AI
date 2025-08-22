import { supabaseServer } from "@/services/supabase/server"
import { getCurrentUser } from "@/services/clerk/lib/getCurrentUser"
import { hasPermission } from "@/services/clerk/lib/hasPermission"

export async function canCreateQuestion() {
  return await Promise.any([
    hasPermission("unlimited_questions").then(bool => bool || Promise.reject()),
    Promise.all([hasPermission("5_questions"), getUserQuestionCount()]).then(
      ([has, c]) => {
        if (has && c < 5) return true
        return Promise.reject()
      }
    ),
  ]).catch(() => false)
}

async function getUserQuestionCount() {
  const { userId } = await getCurrentUser()
  if (userId == null) return 0

  return getQuestionCount(userId)
}

async function getQuestionCount(userId: string) {
  if (!supabaseServer) throw new Error('Supabase not configured')

  const { count, error } = await supabaseServer
    .from('questions')
    .select('id', { count: 'exact', head: true })
    .eq('job_info!inner.userId', userId)

  if (error) throw error
  return count || 0
}
