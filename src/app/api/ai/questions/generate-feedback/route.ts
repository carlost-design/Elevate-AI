import { supabaseServer } from "@/services/supabase/server"
import { getJobInfoIdTag } from "@/features/jobInfos/dbCache"
import { getQuestionIdTag } from "@/features/questions/dbCache"
import { generateAiQuestionFeedback } from "@/services/ai/questions"
import { getCurrentUser } from "@/services/clerk/lib/getCurrentUser"
import { cacheTag } from "next/dist/server/use-cache/cache-tag"
import z from "zod"
import type { Question } from "@/services/supabase/lib/questions"
import type { JobInfo } from "@/services/supabase/lib/jobInfos"

const schema = z.object({
  prompt: z.string().min(1),
  questionId: z.string().min(1),
})

export async function POST(req: Request) {
  const body = await req.json()
  const result = schema.safeParse(body)

  if (!result.success) {
    return new Response("Error generating your feedback", { status: 400 })
  }

  const { prompt: answer, questionId } = result.data
  const { userId } = await getCurrentUser()

  if (userId == null) {
    return new Response("You are not logged in", { status: 401 })
  }

  const question = await getQuestion(questionId, userId)
  if (question == null) {
    return new Response("You do not have permission to do this", {
      status: 403,
    })
  }

  const res = generateAiQuestionFeedback({
    question: question.text,
    answer,
  })

  return res.toDataStreamResponse({ sendUsage: false })
}

async function getQuestion(id: string, userId: string): Promise<(Question & { jobInfo: Pick<JobInfo, 'id' | 'userId'> }) | null> {
  "use cache"
  cacheTag(getQuestionIdTag(id))

  if (!supabaseServer) throw new Error('Supabase not configured')
  
  const { data: question, error } = await supabaseServer
    .from('questions')
    .select(`
      *,
      job_info!inner(
        id,
        userId
      )
    `)
    .eq('id', id)
    .single()

  if (error && error.code !== 'PGRST116') throw error
  if (!question) return null

  const jobInfo = Array.isArray(question.job_info) ? question.job_info[0] : question.job_info
  cacheTag(getJobInfoIdTag(jobInfo.id))

  if (jobInfo.userId !== userId) return null
  
  return {
    ...question,
    jobInfo
  }
}
