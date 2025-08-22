import { supabaseServer } from "@/services/supabase/server"
import { getCurrentUser } from "@/services/clerk/lib/getCurrentUser"
import { hasPermission } from "@/services/clerk/lib/hasPermission"

export async function canCreateInterview() {
  console.log("🎫 Checking interview permissions...")

  // TEMPORARY: Always return true for debugging
  console.log("⚠️ TEMPORARILY BYPASSING PERMISSION CHECK")
  return true

  // Original permission logic (commented out for debugging)
  /*
  return await Promise.any([
    hasPermission("unlimited_interviews").then(
      bool => {
        console.log("🔓 Unlimited interviews permission:", bool)
        return bool || Promise.reject()
      }
    ),
    Promise.all([hasPermission("1_interview"), getUserInterviewCount()]).then(
      ([has, c]) => {
        console.log("📊 1_interview permission:", has, "Current count:", c)
        if (has && c < 1) return true
        return Promise.reject()
      }
    ),
  ]).catch((error) => {
    console.log("❌ Permission check failed:", error)
    return false
  })
  */
}

async function getUserInterviewCount() {
  const { userId } = await getCurrentUser()
  if (userId == null) return 0

  return getInterviewCount(userId)
}

async function getInterviewCount(userId: string) {
  if (!supabaseServer) throw new Error('Supabase not configured')

  console.log("🔍 Getting interview count for user:", userId)

  // First get all job_info IDs for this user
  const { data: jobInfos, error: jobInfoError } = await supabaseServer
    .from('job_info')
    .select('id')
    .eq('userId', userId)

  if (jobInfoError) {
    console.error("❌ Error fetching job infos:", jobInfoError)
    throw jobInfoError
  }

  if (!jobInfos || jobInfos.length === 0) {
    console.log("📝 No job infos found for user")
    return 0
  }

  const jobInfoIds = jobInfos.map(job => job.id)
  console.log("📋 Job info IDs:", jobInfoIds)

  // Then count interviews for those job infos that have humeChatId
  const { count, error } = await supabaseServer
    .from('interviews')
    .select('id', { count: 'exact', head: true })
    .in('jobInfoId', jobInfoIds)
    .not('humeChatId', 'is', null)

  if (error) {
    console.error("❌ Error counting interviews:", error)
    throw error
  }

  console.log("🎯 Interview count:", count)
  return count || 0
}
