<script setup lang="ts">
import { useRoute } from 'vue-router'
import {
  LayoutDashboard,
  Palette,
  Users,
  GitMerge,
  BarChart3,
  FileText,
  LogOut,
  type LucideIcon,
} from 'lucide-vue-next'

// 1. Definisikan Interface untuk Menu Item
interface MenuItem {
  name: string
  path: string
  icon: LucideIcon | object
}

const route = useRoute()

// 2. Typed Array
const menuItems: MenuItem[] = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Artworks', path: '/artworks', icon: Palette },
  { name: 'Pipeline', path: '/pipeline', icon: GitMerge },
  { name: 'Contacts', path: '/contacts', icon: Users },
  { name: 'Analytics', path: '/analytics', icon: BarChart3 },
  { name: 'Reports', path: '/reports', icon: FileText },
]

const isActive = (path: string): boolean => route.path.startsWith(path)
</script>

<template>
  <aside
    class="fixed left-0 top-0 h-screen w-64 bg-charcoal-900 border-r border-charcoal-800 flex flex-col z-50 transition-all duration-300"
  >
    <div class="h-20 flex items-center px-8 border-b border-charcoal-800">
      <h1 class="text-2xl font-bold tracking-tight text-white">
        Art<span class="text-copper-500">Connect</span>.
      </h1>
    </div>

    <nav class="flex-1 overflow-y-auto py-6 px-4 space-y-1">
      <p class="px-4 text-xs font-semibold text-charcoal-600 uppercase tracking-wider mb-2">
        Workspace
      </p>

      <router-link
        v-for="item in menuItems"
        :key="item.path"
        :to="item.path"
        class="group flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200"
        :class="
          isActive(item.path)
            ? 'bg-charcoal-800 text-copper-500 shadow-sm'
            : 'text-grey-400 hover:bg-charcoal-800 hover:text-grey-100'
        "
      >
        <component
          :is="item.icon"
          class="mr-3 h-5 w-5 transition-colors"
          :class="
            isActive(item.path) ? 'text-copper-500' : 'text-charcoal-500 group-hover:text-grey-100'
          "
        />
        {{ item.name }}
      </router-link>
    </nav>

    <div class="p-4 border-t border-charcoal-800">
      <button
        class="flex items-center w-full px-4 py-3 text-sm font-medium text-grey-400 rounded-lg hover:bg-charcoal-800 hover:text-red-400 transition-colors"
      >
        <LogOut class="mr-3 h-5 w-5" />
        Sign Out
      </button>
    </div>
  </aside>
</template>
