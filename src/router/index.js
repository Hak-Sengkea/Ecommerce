import Category from '@/components/Category.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/category',
      name: 'category',
      coponent: Category
    }
  ],
})

export default router
