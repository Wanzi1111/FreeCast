import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('../views/ProjectsView.vue'),
    },
    {
      path: '/projects/:id',
      name: 'project-detail',
      component: () => import('../views/ProjectDetail.vue'),
    },
    {
      path: '/ai-practice',
      name: 'ai-practice',
      component: () => import('../views/AiPracticeView.vue'),
    },
    {
      path: '/ai-practice/:id',
      name: 'ai-practice-detail',
      component: () => import('../views/AiPracticeDetail.vue'),
    },
    {
      path: '/episodes',
      redirect: '/projects',
    },
    {
      path: '/episodes/:id',
      redirect: (to) => `/projects/${to.params.id}`,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
