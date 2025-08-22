import { supabaseServer } from "@/services/supabase/server"
import { getJobInfoIdTag } from "@/features/jobInfos/dbCache"
import { insertQuestion } from "@/features/questions/db"
import { getQuestionJobInfoTag } from "@/features/questions/dbCache"
import { canCreateQuestion } from "@/features/questions/permissions"
import { PLAN_LIMIT_MESSAGE } from "@/lib/errorToast"
import { generateAiQuestion } from "@/services/ai/questions"
import { getCurrentUser } from "@/services/clerk/lib/getCurrentUser"
import { createDataStreamResponse } from "ai"
import { cacheTag } from "next/dist/server/use-cache/cache-tag"
import z from "zod"
import type { JobInfo } from "@/services/supabase/lib/jobInfos"
import type { Question, QuestionDifficulty } from "@/services/supabase/lib/questions"

const questionDifficulties = ["easy", "medium", "hard"] as const

const schema = z.object({
  prompt: z.enum(questionDifficulties),
  jobInfoId: z.string().min(1),
})

export async function POST(req: Request) {
  const body = await req.json()
  const result = schema.safeParse(body)

  if (!result.success) {
    return new Response("Error generating your question", { status: 400 })
  }

  const { prompt: difficulty, jobInfoId } = result.data
  const { userId } = await getCurrentUser()

  if (userId == null) {
    return new Response("You are not logged in", { status: 401 })
  }

  if (!(await canCreateQuestion())) {
    return new Response(PLAN_LIMIT_MESSAGE, { status: 403 })
  }

  const jobInfo = await getJobInfo(jobInfoId, userId)
  if (jobInfo == null) {
    return new Response("You do not have permission to do this", {
      status: 403,
    })
  }

  const previousQuestions = await getQuestions(jobInfoId)

  return createDataStreamResponse({
    execute: async dataStream => {
      const res = generateAiQuestion({
        previousQuestions,
        jobInfo,
        difficulty,
        onFinish: async question => {
          const { id } = await insertQuestion({
            text: question,
            jobInfoId,
            difficulty,
          })

          dataStream.writeData({ questionId: id })
        },
      })
      res.mergeIntoDataStream(dataStream, { sendUsage: false })
    },
  })
}

async function getQuestions(jobInfoId: string): Promise<Question[]> {
  "use cache"
  cacheTag(getQuestionJobInfoTag(jobInfoId))

  if (!supabaseServer) throw new Error('Supabase not configured')
  const { data, error } = await supabaseServer
    .from('questions')
    .select('*')
    .eq('jobInfoId', jobInfoId)
    .order('createdAt', { ascending: true })
  
  if (error) throw error
  return data || []
}

async function getJobInfo(id: string, userId: string): Promise<JobInfo | null> {
  "use cache"
  cacheTag(getJobInfoIdTag(id))

  if (!supabaseServer) throw new Error('Supabase not configured')
  const { data, error } = await supabaseServer
    .from('job_info')
    .select('*')
    .eq('id', id)
    .eq('userId', userId)
    .single()
  
  if (error && error.code !== 'PGRST116') throw error
  return data
}
