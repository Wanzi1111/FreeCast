<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { RouterView } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import LoadingScreen from './components/LoadingScreen.vue'
import { useTheme } from './composables/useTheme'
import { usePortfolioStore } from './stores/portfolio'
import { useAiPracticeStore } from './stores/aiPractice'

useTheme()

// 启动时从服务端 API 拉取内容数据（失败自动回退本地数据）
onMounted(() => {
  usePortfolioStore().init()
  useAiPracticeStore().init()
})

// 首屏加载：每个浏览器会话只展示一次，点击后进入站点
const SESSION_KEY = 'loading-entered'
const showLoading = ref(sessionStorage.getItem(SESSION_KEY) !== '1')

function handleEnter() {
  sessionStorage.setItem(SESSION_KEY, '1')
  showLoading.value = false
}
</script>

<template>
  <Transition name="loading-fade">
    <LoadingScreen v-if="showLoading" @enter="handleEnter" />
  </Transition>
  <AppHeader />
  <main class="main-content">
    <RouterView />
  </main>
</template>

<style scoped>
.main-content {
  flex: 1;
  padding-bottom: 20px;
}
</style>

<style>
.loading-fade-leave-active {
  transition: opacity 0.6s ease;
  pointer-events: none;
}
.loading-fade-leave-to {
  opacity: 0;
}
</style>
