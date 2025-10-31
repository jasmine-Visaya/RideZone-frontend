import { createRouter, createWebHistory } from 'vue-router'
import dashboard from '../components/dashboard.vue'
import cars from '../components/cars.vue'

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: dashboard
  },
  {
    path: '/cars',
    name: 'cars',
    component: cars
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
