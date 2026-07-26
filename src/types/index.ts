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
