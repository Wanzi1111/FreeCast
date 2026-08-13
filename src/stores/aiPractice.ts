import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { aiPractices as allAiPractices } from '@/data/aiPractice'
import type { AiCategory } from '@/types'

export const useAiPracticeStore = defineStore('aiPractice', () => {
  const searchQuery = ref('')
  const selectedCategory = ref<AiCategory>('全部')

  const filteredAiPractices = computed(() => {
    let result = allAiPractices

    if (selectedCategory.value !== '全部') {
      result = result.filter((item) => item.category === selectedCategory.value)
    }

    if (searchQuery.value.trim()) {
      const q = searchQuery.value.trim().toLowerCase()
      result = result.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q),
      )
    }

    return [...result].sort((a, b) => b.id - a.id)
  })

  const featuredAiPractices = computed(() => allAiPractices.slice(0, 3))

  function getAiPracticeById(id: number) {
    return allAiPractices.find((item) => item.id === id)
  }

  function setSearch(query: string) {
    searchQuery.value = query
  }

  function setCategory(category: AiCategory) {
    selectedCategory.value = category
  }

  return {
    searchQuery,
    selectedCategory,
    filteredAiPractices,
    featuredAiPractices,
    getAiPracticeById,
    setSearch,
    setCategory,
  }
})
