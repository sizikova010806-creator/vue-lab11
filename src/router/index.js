import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue' //.. - выйти из папки router, /views - зайти в папку views

const routes = [ // Массив маршрутов
  {
    path: '/',
    name: 'home',
    component: HomeView // Без ленивой загрузки (загружается сразу)
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue') // С ленивой загрузкой (загружается при переходе)
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../views/ContactView.vue')
  },
  {
    path: '/services',
    name: 'services',
    component: () => import('../views/ServicesView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
}) // Создаём маршрутизатор

export default router