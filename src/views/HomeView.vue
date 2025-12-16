<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useArtworkStore } from '@/stores/artworkStore'
import { TrendingUp, Palette, Layers, DollarSign, ArrowRight, Plus, Zap } from 'lucide-vue-next'

const store = useArtworkStore()

onMounted(() => {
  store.fetchArtworks()
})

// Computed Stats (Real-time dari Store)
const totalArtworks = computed(() => store.items.length)

const totalValue = computed(() => {
  return store.items.reduce((acc, curr) => acc + curr.price, 0)
})

const wipCount = computed(() => {
  return store.items.filter((item) => item.status === 'wip').length
})

const recentArtworks = computed(() => {
  // Ambil 4 karya terbaru
  return store.items.slice(0, 4)
})

// Formatter Mata Uang
const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
}

// Formatter Angka Singkat (15jt)
const formatShortCurrency = (value: number) => {
  if (value >= 1000000) {
    return (value / 1000000).toFixed(1).replace(/\.0$/, '') + 'jt'
  }
  return value.toLocaleString('id-ID')
}
</script>

<template>
  <div class="space-y-8 animate-fade-in">
    <div class="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
      <div>
        <h1 class="text-3xl font-serif font-bold text-grey-100 mb-2">Dashboard Overview</h1>
        <p class="text-grey-400">Welcome back, here is what's happening in your studio today.</p>
      </div>
      <div class="flex gap-3">
        <router-link
          to="/artworks"
          class="flex items-center px-4 py-2 bg-charcoal-800 hover:bg-charcoal-700 text-grey-100 text-sm font-medium rounded-lg border border-charcoal-700 transition-colors"
        >
          View Gallery
        </router-link>
        <router-link
          to="/pipeline"
          class="flex items-center px-4 py-2 bg-copper-600 hover:bg-copper-500 text-white text-sm font-medium rounded-lg shadow-lg shadow-copper-900/20 transition-all"
        >
          <Zap class="w-4 h-4 mr-2" />
          Manage Pipeline
        </router-link>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div
        class="bg-charcoal-900 p-6 rounded-xl border border-charcoal-800 relative overflow-hidden group"
      >
        <div
          class="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"
        >
          <DollarSign class="w-24 h-24 text-copper-500" />
        </div>
        <div class="relative z-10">
          <p class="text-sm font-medium text-grey-400 mb-1">Estimated Value</p>
          <h3 class="text-3xl font-serif font-bold text-white">
            {{ formatCurrency(totalValue) }}
          </h3>
          <div class="mt-4 flex items-center text-xs text-green-500">
            <TrendingUp class="w-3 h-3 mr-1" />
            <span>+12% from last month</span>
          </div>
        </div>
      </div>

      <div
        class="bg-charcoal-900 p-6 rounded-xl border border-charcoal-800 relative overflow-hidden group"
      >
        <div
          class="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"
        >
          <Palette class="w-24 h-24 text-purple-500" />
        </div>
        <div class="relative z-10">
          <p class="text-sm font-medium text-grey-400 mb-1">Total Artworks</p>
          <h3 class="text-3xl font-serif font-bold text-white">
            {{ totalArtworks }}
            <span class="text-lg font-sans font-normal text-grey-500">Items</span>
          </h3>
          <div class="mt-4 flex items-center text-xs text-grey-400">
            <span>Inventory across all statuses</span>
          </div>
        </div>
      </div>

      <div
        class="bg-charcoal-900 p-6 rounded-xl border border-charcoal-800 relative overflow-hidden group"
      >
        <div
          class="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"
        >
          <Layers class="w-24 h-24 text-blue-500" />
        </div>
        <div class="relative z-10">
          <p class="text-sm font-medium text-grey-400 mb-1">Work In Progress</p>
          <h3 class="text-3xl font-serif font-bold text-white">
            {{ wipCount }} <span class="text-lg font-sans font-normal text-grey-500">Active</span>
          </h3>
          <div class="mt-4 flex items-center text-xs text-blue-400">
            <ArrowRight class="w-3 h-3 mr-1" />
            <router-link to="/pipeline" class="hover:underline">Check Pipeline Board</router-link>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2 space-y-4">
        <div class="flex justify-between items-center">
          <h3 class="text-lg font-medium text-grey-100">Recent Artworks</h3>
          <router-link to="/artworks" class="text-sm text-copper-500 hover:text-copper-400"
            >View All</router-link
          >
        </div>

        <div class="bg-charcoal-900 rounded-xl border border-charcoal-800 overflow-hidden">
          <div v-if="recentArtworks.length === 0" class="p-8 text-center text-grey-500 text-sm">
            No artworks found. Start by creating one!
          </div>
          <div v-else class="divide-y divide-charcoal-800">
            <div
              v-for="art in recentArtworks"
              :key="art.id"
              class="p-4 flex items-center gap-4 hover:bg-charcoal-800/50 transition-colors"
            >
              <div
                class="h-12 w-12 rounded-lg bg-charcoal-800 overflow-hidden shrink-0 border border-charcoal-700"
              >
                <img
                  :src="art.images.find((i) => i.isPrimary)?.url"
                  class="w-full h-full object-cover"
                />
              </div>

              <div class="flex-1 min-w-0">
                <h4 class="text-sm font-medium text-grey-100 truncate">{{ art.title }}</h4>
                <p class="text-xs text-grey-400 truncate">{{ art.medium }}</p>
              </div>

              <div class="text-right hidden sm:block">
                <p class="text-sm font-medium text-copper-500">
                  {{ formatShortCurrency(art.price) }}
                </p>
                <p class="text-[10px] uppercase tracking-wider font-bold text-grey-500">
                  {{ art.status }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-4">
        <h3 class="text-lg font-medium text-grey-100">Quick Actions</h3>

        <div class="bg-charcoal-900 p-4 rounded-xl border border-charcoal-800 space-y-3">
          <router-link
            to="/artworks"
            class="w-full flex items-center p-3 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 border border-charcoal-700 text-grey-200 text-sm font-medium transition-colors group"
          >
            <div
              class="p-2 rounded-full bg-copper-500/10 text-copper-500 mr-3 group-hover:bg-copper-500 group-hover:text-black transition-colors"
            >
              <Plus class="w-4 h-4" />
            </div>
            Add New Artwork
          </router-link>

          <button
            disabled
            class="w-full flex items-center p-3 rounded-lg bg-charcoal-800/50 border border-charcoal-700 text-charcoal-500 text-sm font-medium cursor-not-allowed"
          >
            <div class="p-2 rounded-full bg-charcoal-700 text-charcoal-500 mr-3">
              <DollarSign class="w-4 h-4" />
            </div>
            Record Sale (Soon)
          </button>
        </div>

        <div class="bg-charcoal-900 p-4 rounded-xl border border-charcoal-800">
          <h4 class="text-xs font-semibold text-charcoal-500 uppercase tracking-wider mb-4">
            System Status
          </h4>
          <div class="space-y-3">
            <div class="flex justify-between text-sm">
              <span class="text-grey-400">Database</span>
              <span class="text-green-500 flex items-center text-xs">
                <span class="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>
                Connected
              </span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-grey-400">Storage</span>
              <span class="text-green-500 flex items-center text-xs">
                <span class="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>
                Ready
              </span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-grey-400">Version</span>
              <span class="text-grey-500 text-xs">v1.5.0-alpha</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
