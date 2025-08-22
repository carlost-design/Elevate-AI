"use client"

import { getUser } from "@/features/users/actions"
import { Loader2Icon } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export function OnboardingClient({ userId }: { userId: string }) {
  const router = useRouter()

  useEffect(() => {
    let attempts = 0
    const maxAttempts = 10

    const syncAndCheck = async () => {
      // First attempt: try to sync user
      if (attempts === 0) {
        try {
          await fetch('/api/sync-user', { method: 'POST' })
        } catch (error) {
          console.error('Failed to sync user:', error)
        }
      }

      // Check if user exists
      const user = await getUser(userId)
      if (user != null) {
        console.log("✅ User found, redirecting to /app")
        router.replace("/app")
        return true
      }

      attempts++
      if (attempts >= maxAttempts) {
        console.error('Max attempts reached, user not found')
        return true
      }

      return false
    }

    const intervalId = setInterval(async () => {
      const shouldStop = await syncAndCheck()
      if (shouldStop) {
        clearInterval(intervalId)
      }
    }, 500)

    return () => {
      clearInterval(intervalId)
    }
  }, [userId, router])

  return <Loader2Icon className="animate-spin size-24" />
}
