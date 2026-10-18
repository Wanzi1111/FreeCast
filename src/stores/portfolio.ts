import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { projects as localProjects } from '@/data/projects'
import { request } from '@/api/client'
import type { Category, Project } from '@/types'

const projectOrderByWorkExperience = [
  11, 15, 19, 20, 12, 13, 14, 16, 17, 18,
  1, 2, 3, 4,
  5, 6, 7, 8,
  9,
]

export const usePortfolioStore = defineStore('portfolio', () => {
  // 默认用本地数据渲染，API 返回后替换；请求失败时站点仍可正常浏览
  const projects = ref<Project[]>(localProjects)
  const loaded = ref(false)
  const searchQuery = ref('')
  const selectedCategory = ref<Category>('全部')

  async function init() {
    if (loaded.value) return
    loaded.value = true
    try {
      projects.value = await request<Project[]>('/projects')
    } catch (err) {
      console.warn('[portfolio] API 不可用，回退到本地数据：', err)
    }
  }

  const filteredProjects = computed(() => {
    let result = projects.value

    if (selectedCategory.value !== '全部') {
      result = result.filter((ep) => ep.category === selectedCategory.value)
    }

    if (searchQuery.value.trim()) {
      const q = searchQuery.value.trim().toLowerCase()
      result = result.filter(
        (ep) =>
          ep.title.toLowerCase().includes(q) ||
          ep.description.toLowerCase().includes(q),
      )
    }

    return [...result].sort(
      (a, b) => projectOrderByWorkExperience.indexOf(a.id) - projectOrderByWorkExperience.indexOf(b.id),
    )
  })

  const featuredProjectIds = [15, 19, 12]

  const latestProjects = computed(() =>
    featuredProjectIds
      .map((id) => projects.value.find((project) => project.id === id))
      .filter((project): project is Project => Boolean(project)),
  )

  function getProjectById(id: number) {
    return projects.value.find((ep) => ep.id === id)
  }

  function setSearch(query: string) {
    searchQuery.value = query
  }

  function setCategory(category: Category) {
    selectedCategory.value = category
  }

  return {
    searchQuery,
    selectedCategory,
    filteredProjects,
    latestProjects,
    getProjectById,
    setSearch,
    setCategory,
    init,
  }
})
