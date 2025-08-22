import { upsertUser } from "@/features/users/db"
import { auth } from "@clerk/nextjs/server"
import { createClerkClient } from "@clerk/nextjs/server"
import { env } from "@/data/env/server"

export async function POST() {
  try {
    console.log("🔄 Starting user sync...")
    
    const { userId } = await auth()
    if (!userId) {
      console.log("❌ No userId found")
      return new Response("Unauthorized", { status: 401 })
    }

    console.log("👤 User ID:", userId)

    if (!env.CLERK_SECRET_KEY) {
      console.log("❌ Clerk not configured")
      return new Response("Clerk not configured", { status: 500 })
    }

    const clerkClient = createClerkClient({ secretKey: env.CLERK_SECRET_KEY })
    const user = await clerkClient.users.getUser(userId)
    
    console.log("✅ Got user from Clerk:", user.id)
    
    const email = user.emailAddresses.find(
      e => e.id === user.primaryEmailAddressId
    )?.emailAddress

    if (!email) {
      console.log("❌ No primary email found")
      return new Response("No primary email found", { status: 400 })
    }

    console.log("📧 Email:", email)

    const userData = {
      id: user.id,
      email,
      name: `${user.firstName} ${user.lastName}`,
      imageUrl: user.imageUrl,
    }

    console.log("💾 Saving user to Supabase:", userData)

    await upsertUser(userData)

    console.log("✅ User synced successfully")
    return new Response("User synced", { status: 200 })
  } catch (error) {
    console.error("❌ Sync user error:", error)
    return new Response(`Error syncing user: ${error}`, { status: 500 })
  }
}