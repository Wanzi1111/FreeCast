export interface Project {
  id: number
  title: string
  description: string
  date: string
  meta: string
  category: Category
  coverUrl?: string
  coverColor?: string
  coverLabel?: string
  projectUrl?: string
  projectLinks?: {
    label: string
    url: string
  }[]
  showNotes: string
}

export type Category = '项目' | '技术' | '近期工作' | '全部'

export const CATEGORIES: Category[] = ['全部', '项目', '技术', '近期工作']

export type AiCategory = '全部' | 'AI Coding' | 'Prompt 沉淀' | '工具链'

export const AI_CATEGORIES: AiCategory[] = ['全部', 'AI Coding', 'Prompt 沉淀', '工具链']

export interface AiPractice {
  id: number
  title: string
  description: string
  date: string
  meta: string
  category: AiCategory
  coverColor?: string
  coverLabel?: string
  tools: string[]
  scenario: string
  notes: string
  projectUrl?: string
}
