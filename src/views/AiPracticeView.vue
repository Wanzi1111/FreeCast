<script setup lang="ts">
import { useAiPracticeStore } from '@/stores/aiPractice'
import { AI_CATEGORIES } from '@/types'
import AiPracticeCard from '@/components/AiPracticeCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import CategoryFilter from '@/components/CategoryFilter.vue'

const aiPracticeStore = useAiPracticeStore()
</script>

<template>
  <div class="ai-page">
    <div class="container">
      <header class="page-header">
        <h1 class="page-header__title">AI 实践</h1>
        <p class="page-header__desc">AI Coding 工程化落地、Prompt 与技能包沉淀、AI 工具链使用经验</p>
      </header>

      <div class="filters">
        <SearchBar
          :model-value="aiPracticeStore.searchQuery"
          placeholder="搜索 AI 实践关键词..."
          @update:model-value="aiPracticeStore.setSearch"
        />
        <CategoryFilter
          :categories="AI_CATEGORIES"
          :model-value="aiPracticeStore.selectedCategory"
          @update:model-value="aiPracticeStore.setCategory"
        />
      </div>

      <div v-if="aiPracticeStore.filteredAiPractices.length" class="ai-grid">
        <AiPracticeCard
          v-for="practice in aiPracticeStore.filteredAiPractices"
          :key="practice.id"
          :practice="practice"
        />
      </div>

      <div v-else class="empty-state">
        <span class="empty-state__icon">🔍</span>
        <p class="empty-state__text">没有找到匹配的 AI 实践</p>
        <button
          class="empty-state__btn"
          @click="aiPracticeStore.setSearch(''); aiPracticeStore.setCategory('全部')"
        >
          清除筛选
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ai-page {
  padding: 40px 0;
}

.page-header {
  margin-bottom: 32px;
}

.page-header__title {
  font-size: 32px;
  font-weight: 800;
  margin-bottom: 8px;
}

.page-header__desc {
  color: var(--color-text-secondary);
  font-size: 16px;
}

.filters {
  display: flex;
  gap: 16px;
  margin-bottom: 32px;
  flex-wrap: wrap;
  align-items: center;
}

.ai-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.empty-state__icon {
  font-size: 48px;
  display: block;
  margin-bottom: 16px;
}

.empty-state__text {
  font-size: 16px;
  color: var(--color-text-secondary);
  margin-bottom: 20px;
}

.empty-state__btn {
  background: var(--color-primary);
  color: #fff;
  border: none;
  padding: 10px 24px;
  border-radius: var(--radius-sm);
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s;
}

.empty-state__btn:hover {
  background: var(--color-primary-light);
}

@media (max-width: 900px) {
  .ai-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .ai-grid {
    grid-template-columns: 1fr;
  }

  .filters {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
