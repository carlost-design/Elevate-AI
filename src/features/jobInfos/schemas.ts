import z from "zod"

export const jobInfoSchema = z.object({
  name: z.string().min(1, "Required"),
  title: z.string().min(1).nullable(),
  experienceLevel: z.enum(['junior', 'mid-level', 'senior'] as const),
  description: z.string().min(1, "Required"),
})
