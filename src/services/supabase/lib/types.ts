export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          name: string
          email: string
          imageUrl: string
          createdAt: string
          updatedAt: string
        }
        Insert: {
          id: string
          name: string
          email: string
          imageUrl: string
          createdAt?: string
          updatedAt?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          imageUrl?: string
          createdAt?: string
          updatedAt?: string
        }
      }
      job_info: {
        Row: {
          id: string
          title: string | null
          name: string
          experienceLevel: 'junior' | 'mid-level' | 'senior'
          description: string
          userId: string
          createdAt: string
          updatedAt: string
        }
        Insert: {
          id?: string
          title?: string | null
          name: string
          experienceLevel: 'junior' | 'mid-level' | 'senior'
          description: string
          userId: string
          createdAt?: string
          updatedAt?: string
        }
        Update: {
          id?: string
          title?: string | null
          name?: string
          experienceLevel?: 'junior' | 'mid-level' | 'senior'
          description?: string
          userId?: string
          createdAt?: string
          updatedAt?: string
        }
      }
      interviews: {
        Row: {
          id: string
          jobInfoId: string
          duration: string
          humeChatId: string | null
          feedback: string | null
          createdAt: string
          updatedAt: string
        }
        Insert: {
          id?: string
          jobInfoId: string
          duration: string
          humeChatId?: string | null
          feedback?: string | null
          createdAt?: string
          updatedAt?: string
        }
        Update: {
          id?: string
          jobInfoId?: string
          duration?: string
          humeChatId?: string | null
          feedback?: string | null
          createdAt?: string
          updatedAt?: string
        }
      }
      questions: {
        Row: {
          id: string
          jobInfoId: string
          text: string
          difficulty: 'easy' | 'medium' | 'hard'
          createdAt: string
          updatedAt: string
        }
        Insert: {
          id?: string
          jobInfoId: string
          text: string
          difficulty: 'easy' | 'medium' | 'hard'
          createdAt?: string
          updatedAt?: string
        }
        Update: {
          id?: string
          jobInfoId?: string
          text?: string
          difficulty?: 'easy' | 'medium' | 'hard'
          createdAt?: string
          updatedAt?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      job_infos_experience_level: 'junior' | 'mid-level' | 'senior'
      questions_question_difficulty: 'easy' | 'medium' | 'hard'
    }
  }
}