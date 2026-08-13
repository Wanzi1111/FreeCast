<script setup lang="ts">
import { usePortfolioStore } from '@/stores/portfolio'
import { CATEGORIES } from '@/types'
import ProjectCard from '@/components/ProjectCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import CategoryFilter from '@/components/CategoryFilter.vue'

const portfolioStore = usePortfolioStore()
</script>

<template>
  <div class="projects-page">
    <div class="container">
      <header class="page-header">
        <h1 class="page-header__title">全部项目</h1>
        <p class="page-header__desc">按项目、技术方向和近期工作查看完整前端经历</p>
      </header>

      <div class="filters">
        <SearchBar
          :model-value="portfolioStore.searchQuery"
          placeholder="搜索项目、技术或关键词..."
          @update:model-value="portfolioStore.setSearch"
        />
        <CategoryFilter
          :categories="CATEGORIES"
          :model-value="portfolioStore.selectedCategory"
          @update:model-value="portfolioStore.setCategory"
        />
      </div>

      <div v-if="portfolioStore.filteredProjects.length" class="projects-grid">
        <ProjectCard
          v-for="project in portfolioStore.filteredProjects"
          :key="project.id"
          :project="project"
        />
      </div>

      <div v-else class="empty-state">
        <span class="empty-state__icon">🔍</span>
        <p class="empty-state__text">没有找到匹配的项目</p>
        <button class="empty-state__btn" @click="portfolioStore.setSearch(''); portfolioStore.setCategory('全部')">
          清除筛选
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.projects-page {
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

.projects-grid {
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
  .projects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }

  .filters {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
