import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { projects as allProjects } from '@/data/projects'
import type { Category } from '@/types'

const projectOrderByWorkExperience = [
  11, 15, 19, 12, 13, 14, 16, 17, 18,
  1, 2, 3, 4,
  5, 6, 7, 8,
  9,
]

export const usePortfolioStore = defineStore('portfolio', () => {
  const searchQuery = ref('')
  const selectedCategory = ref<Category>('全部')

  const filteredProjects = computed(() => {
    let result = allProjects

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
      .map((id) => allProjects.find((project) => project.id === id))
      .filter((project): project is (typeof allProjects)[number] => Boolean(project)),
  )

  function getProjectById(id: number) {
    return allProjects.find((ep) => ep.id === id)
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
  }
})
