// src/router/index.ts
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import AppLayout from '@/components/layout/AppLayout.vue'

// Views - Main Modules
const HomeView = () => import('@/views/HomeView.vue')
const ArtworkListView = () => import('@/views/artworks/ArtworkListView.vue')
const PipelineBoardView = () => import('@/components/modules/pipeline/PipelineBoardView.vue')
const ContactListView = () => import('@/components/modules/contacts/ContactListView.vue')
const AnalyticsView = () => import('@/views/analytics/AnalyticsView.vue')

// Views - Auth
const LoginView = () => import('@/views/auth/LoginView.vue')
const RegisterView = () => import('@/views/auth/RegisterView.vue')

const routes: Array<RouteRecordRaw> = [
  // 1. Protected Routes (Butuh Login)
  {
    path: '/',
    component: AppLayout,
    meta: { requiresAuth: true }, // Guard Flag
    children: [
      {
        path: '',
        redirect: 'dashboard',
      },
      {
        path: 'dashboard',
        name: 'dashboard',
        component: HomeView,
        meta: { title: 'Dashboard Overview' },
      },
      {
        path: 'artworks',
        name: 'artworks',
        component: ArtworkListView,
        meta: { title: 'My Collection' },
      },
      {
        path: 'pipeline',
        name: 'pipeline',
        component: PipelineBoardView,
        meta: { title: 'Production Pipeline' },
      },
      {
        path: 'contacts',
        name: 'contacts',
        component: ContactListView,
        meta: { title: 'Network & Contacts' },
      },
      {
        path: 'analytics',
        name: 'analytics',
        component: AnalyticsView,
        meta: { title: 'Business Analytics' },
      },
      {
        path: 'reports',
        name: 'reports',
        component: HomeView,
        meta: { title: 'Export & Reports' },
      },
    ],
  },

  // 2. Public Routes (Auth)
  {
    path: '/auth',
    redirect: '/auth/login',
    children: [
      {
        path: 'login',
        name: 'login',
        component: LoginView,
        meta: { title: 'Sign In', guestOnly: true },
      },
      {
        path: 'register',
        name: 'register',
        component: RegisterView,
        meta: { title: 'Create Account', guestOnly: true },
      },
    ],
  },

  // 3. Catch All (404)
  {
    path: '/:pathMatch(.*)*',
    redirect: '/dashboard',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// NAVIGATION GUARDS (Global Protection)
router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore()
  const isAuthenticated = authStore.isAuthenticated

  // Set Document Title
  if (to.meta.title) {
    document.title = `${to.meta.title as string} | ArtConnect`
  }

  // Logic Redirect
  if (to.meta.requiresAuth && !isAuthenticated) {
    // Kalau mau ke halaman rahasia tapi belum login -> Lempar ke Login
    next({ name: 'login' })
  } else if (to.meta.guestOnly && isAuthenticated) {
    // Kalau sudah login tapi mau ke halaman login lagi -> Lempar ke Dashboard
    next({ name: 'dashboard' })
  } else {
    // Lanjut
    next()
  }
})

export default router
