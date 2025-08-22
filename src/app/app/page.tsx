import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { supabaseServer } from "@/services/supabase/server"
import { JobInfoForm } from "@/features/jobInfos/components/JobInfoForm"
import { getJobInfoUserTag } from "@/features/jobInfos/dbCache"
import { formatExperienceLevel } from "@/features/jobInfos/lib/formatters"
import { getCurrentUser } from "@/services/clerk/lib/getCurrentUser"
import { ArrowRightIcon, Loader2Icon, PlusIcon } from "lucide-react"
import { cacheTag } from "next/dist/server/use-cache/cache-tag"
import Link from "next/link"
import { Suspense } from "react"

export default function AppPage() {
  return (
    <Suspense
      fallback={
        <div className="h-screen-header flex items-center justify-center">
          <Loader2Icon className="size-24 animate-spin" />
        </div>
      }
    >
      <JobInfos />
    </Suspense>
  )
}

async function JobInfos() {
  console.log("🏠 Rendering JobInfos component")
  
  const { userId, redirectToSignIn } = await getCurrentUser()
  console.log("👤 Current user ID:", userId)
  
  if (userId == null) {
    console.log("❌ No user ID, redirecting to sign in")
    return redirectToSignIn()
  }

  console.log("📋 Fetching job infos for user:", userId)
  const jobInfos = await getJobInfos(userId)
  console.log("📋 Job infos fetched:", jobInfos.length, "items")

  if (jobInfos.length === 0) {
    console.log("📝 No job infos found, showing welcome screen")
    return <NoJobInfos />
  }

  return (
    <div className="container my-4">
      <div className="flex gap-2 justify-between mb-6">
        <h1 className="text-3xl md:text-4xl lg:text-5xl">
          Select a job description
        </h1>
        <Button asChild>
          <Link href="/app/job-infos/new">
            <PlusIcon />
            Create Job Description
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 has-hover:*:not-hover:opacity-70">
        {jobInfos.map(jobInfo => (
          <Link
            className="hover:scale-[1.02] transition-[transform_opacity]"
            href={`/app/job-infos/${jobInfo.id}`}
            key={jobInfo.id}
          >
            <Card className="h-full">
              <div className="flex items-center justify-between h-full">
                <div className="space-y-4 h-full">
                  <CardHeader>
                    <CardTitle className="text-lg">{jobInfo.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground line-clamp-3">
                    {jobInfo.description}
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    <Badge variant="outline">
                      {formatExperienceLevel(jobInfo.experienceLevel)}
                    </Badge>
                    {jobInfo.title && (
                      <Badge variant="outline">{jobInfo.title}</Badge>
                    )}
                  </CardFooter>
                </div>
                <CardContent>
                  <ArrowRightIcon className="size-6" />
                </CardContent>
              </div>
            </Card>
          </Link>
        ))}
        <Link className="transition-opacity" href="/app/job-infos/new">
          <Card className="h-full flex items-center justify-center border-dashed border-3 bg-transparent hover:border-primary/50 transition-colors shadow-none">
            <div className="text-lg flex items-center gap-2">
              <PlusIcon className="size-6" />
              New Job Description
            </div>
          </Card>
        </Link>
      </div>
    </div>
  )
}

function NoJobInfos() {
  console.log("🎉 Rendering NoJobInfos welcome screen")
  return (
    <div className="container my-4 max-w-5xl bg-background text-foreground min-h-screen">
      <h1 className="text-3xl md:text-4xl lg:text-5xl mb-4">
        Welcome to ElevateAI
      </h1>
      <p className="text-muted-foreground mb-8">
        ElevateAI helps you master job interviews with AI-powered practice sessions. 
        Start by creating a job description below - this can be copied directly from 
        a job listing or general information about your target role. The more specific 
        you are, the more realistic and valuable your practice interviews will be.
      </p>
      <Card>
        <CardContent>
          <JobInfoForm />
        </CardContent>
      </Card>
    </div>
  )
}

async function getJobInfos(userId: string) {
  "use cache"
  cacheTag(getJobInfoUserTag(userId))

  if (!supabaseServer) {
    console.log("❌ Supabase not configured in getJobInfos")
    return []
  }

  const { data, error } = await supabaseServer
    .from('job_info')
    .select('*')
    .eq('userId', userId)
    .order('updatedAt', { ascending: false })

  if (error) {
    console.error("❌ Error fetching job infos:", error)
    throw error
  }

  return data || []
}
