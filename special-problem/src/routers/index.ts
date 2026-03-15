import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/login',
  },
  {
    path: '/login',
    name: 'LoginPage',
    component: () => import('@/views/auth/pages/LoginPage.vue'),
    meta: {
      layout: 'blank',
      title: 'Login',
    },
  },
  {
    path: '/home',
    name: 'HomePage',
    component: () => import('@/views/HomePage.vue'),
    meta: {
      layout: 'main',
      title: 'Home',
    },
  },
  {
    path: '/course/:id',
    name: 'CourseDetail',
    component: () => import('@/views/course/pages/CourseDetailPage.vue'),
    meta: {
      layout: 'main',
      title: 'Course Detail',
      requiresAuth: true
    }
  },
  {
    path: '/profile',
    name: 'ProfilePage',
    component: () => import('@/views/user/pages/ProfilePage.vue'),
  },
  {
    path: '/checkin',
    name: 'CheckInPage',
    component: () => import('@/views/scan/pages/CheckinPage.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router