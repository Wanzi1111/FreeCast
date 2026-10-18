import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { aiPractices as localAiPractices } from '@/data/aiPractice'
import { request } from '@/api/client'
import type { AiCategory, AiPractice } from '@/types'

export const useAiPracticeStore = defineStore('aiPractice', () => {
  // 默认用本地数据渲染，API 返回后替换；请求失败时站点仍可正常浏览
  const aiPractices = ref<AiPractice[]>(localAiPractices)
  const loaded = ref(false)
  const searchQuery = ref('')
  const selectedCategory = ref<AiCategory>('全部')

  async function init() {
    if (loaded.value) return
    loaded.value = true
    try {
      aiPractices.value = await request<AiPractice[]>('/ai-practices')
    } catch (err) {
      console.warn('[aiPractice] API 不可用，回退到本地数据：', err)
    }
  }

  const filteredAiPractices = computed(() => {
    let result = aiPractices.value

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

  const featuredAiPractices = computed(() => aiPractices.value.slice(0, 3))

  function getAiPracticeById(id: number) {
    return aiPractices.value.find((item) => item.id === id)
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
    init,
  }
})
