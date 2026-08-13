<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAiPracticeStore } from '@/stores/aiPractice'
import { renderMarkdown } from '@/utils/markdown'

const route = useRoute()
const router = useRouter()
const aiPracticeStore = useAiPracticeStore()

const practice = computed(() => {
  const id = Number(route.params.id)
  return aiPracticeStore.getAiPracticeById(id)
})
</script>

<template>
  <div class="detail-page">
    <div class="container" v-if="practice">
      <button class="back-btn" @click="router.back()">← 返回</button>

      <div class="detail">
        <div class="detail__cover">
          <div class="detail__cover-placeholder" :style="{ backgroundColor: practice.coverColor }">
            <span>{{ practice.coverLabel }}</span>
          </div>
        </div>

        <div class="detail__info">
          <span class="detail__category">{{ practice.category }}</span>
          <h1 class="detail__title">{{ practice.title }}</h1>
          <div class="detail__meta">
            <span>{{ practice.meta }}</span>
          </div>
          <p class="detail__desc">{{ practice.description }}</p>

          <div class="detail__scenario">
            <span class="detail__scenario-label">应用场景</span>
            <span class="detail__scenario-text">{{ practice.scenario }}</span>
          </div>

          <div class="detail__tools">
            <span v-for="tool in practice.tools" :key="tool" class="detail__tool">{{ tool }}</span>
          </div>
        </div>
      </div>

      <div class="show-notes" v-if="practice.notes">
        <h2 class="show-notes__title">实践记录</h2>
        <div class="show-notes__content" v-html="renderMarkdown(practice.notes)"></div>
      </div>

      <div class="project-url" v-if="practice.projectUrl">
        <a :href="practice.projectUrl" target="_blank" rel="noopener noreferrer">
          🔗 相关地址：{{ practice.projectUrl }}
        </a>
      </div>
    </div>

    <div class="container" v-else>
      <div class="not-found">
        <p>未找到该 AI 实践</p>
        <RouterLink to="/ai-practice">返回 AI 实践列表</RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.detail-page {
  padding: 40px 0;
}

.back-btn {
  background: none;
  border: none;
  color: var(--color-primary);
  font-size: 15px;
  cursor: pointer;
  margin-bottom: 24px;
  padding: 4px 0;
}

.back-btn:hover {
  color: var(--color-primary-light);
}

.detail {
  display: flex;
  gap: 40px;
  margin-bottom: 48px;
}

.detail__cover {
  flex-shrink: 0;
  width: 280px;
  height: 280px;
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.detail__cover-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  background-image:
    radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.15) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 40%);
}

.detail__cover-placeholder span {
  color: #fff;
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 2px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  padding: 12px 28px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 10px;
  backdrop-filter: blur(2px);
}

.detail__info {
  flex: 1;
}

.detail__category {
  display: inline-block;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-primary);
  background: var(--color-primary-bg);
  padding: 4px 12px;
  border-radius: 20px;
  margin-bottom: 12px;
}

.detail__title {
  font-size: 28px;
  font-weight: 800;
  line-height: 1.3;
  margin-bottom: 16px;
}

.detail__meta {
  display: flex;
  gap: 20px;
  font-size: 14px;
  color: var(--color-text-secondary);
  margin-bottom: 16px;
}

.detail__desc {
  font-size: 15px;
  color: var(--color-text-secondary);
  line-height: 1.7;
  margin-bottom: 20px;
}

.detail__scenario {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 16px;
}

.detail__scenario-label {
  flex-shrink: 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-primary);
}

.detail__scenario-text {
  font-size: 14px;
  color: var(--color-text);
}

.detail__tools {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.detail__tool {
  font-size: 12px;
  font-weight: 500;
  color: var(--color-text-secondary);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-light);
  padding: 4px 10px;
  border-radius: 4px;
}

.show-notes {
  border-top: 1px solid var(--color-border-light);
  padding-top: 32px;
}

.show-notes__title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 20px;
}

.show-notes__content :deep(h3) {
  font-size: 16px;
  font-weight: 700;
  margin: 20px 0 12px;
  color: var(--color-text);
}

.show-notes__content :deep(ul) {
  padding-left: 20px;
  margin-bottom: 16px;
}

.show-notes__content :deep(li) {
  font-size: 14px;
  color: var(--color-text-secondary);
  line-height: 1.8;
  margin-bottom: 4px;
}

.show-notes__content :deep(strong) {
  color: var(--color-text);
}

.project-url {
  margin-top: 24px;
}

.project-url a {
  font-size: 14px;
  color: var(--color-primary);
  word-break: break-all;
}

.project-url a:hover {
  text-decoration: underline;
}

.not-found {
  text-align: center;
  padding: 80px 20px;
  color: var(--color-text-secondary);
}

@media (max-width: 640px) {
  .detail {
    flex-direction: column;
    gap: 24px;
  }

  .detail__cover {
    width: 100%;
    height: auto;
    aspect-ratio: 1;
    max-width: 300px;
    margin: 0 auto;
  }

  .detail__title {
    font-size: 22px;
  }
}
</style>
