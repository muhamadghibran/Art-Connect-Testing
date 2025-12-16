<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useAnalyticsStore } from '@/stores/analyticsStore'
import { useArtworkStore } from '@/stores/artworkStore' // Cross-module data
import SimpleLineChart from '@/components/modules/analytics/SimpleLineChart.vue'
import SimpleDonutChart from '@/components/modules/analytics/SimpleDonutChart.vue'
import { TrendingUp, Package, Download } from 'lucide-vue-next'

const analyticsStore = useAnalyticsStore()
const artworkStore = useArtworkStore()

onMounted(() => {
  analyticsStore.fetchAnalytics()
  artworkStore.fetchArtworks()
})

// Format Currency
const formatIDR = (val: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(val)
}

// Data untuk Line Chart (Mengambil dari Store)
const chartValues = computed(() => analyticsStore.salesHistory.map((d) => d.amount))
const chartLabels = computed(() => analyticsStore.salesHistory.map((d) => d.month))

// Data untuk Donut Chart (Mengambil real-time inventory status)
const inventoryDistribution = computed(() => {
  const stats = {
    available: artworkStore.artworksByStatus('completed').length,
    wip: artworkStore.artworksByStatus('wip').length,
    sold: artworkStore.artworksByStatus('sold').length,
    concept: artworkStore.artworksByStatus('concept').length,
  }

  return [
    { label: 'Available', value: stats.available, color: '#10b981' }, // Emerald
    { label: 'In Process', value: stats.wip, color: '#3b82f6' }, // Blue
    { label: 'Sold', value: stats.sold, color: '#f59e0b' }, // Amber
    { label: 'Concept', value: stats.concept, color: '#a855f7' }, // Purple
  ].filter((i) => i.value > 0)
})
</script>

<template>
  <div class="space-y-8 animate-fade-in">
    <div class="flex justify-between items-center">
      <div>
        <h2 class="text-2xl font-serif font-semibold text-grey-100">Business Analytics</h2>
        <p class="text-grey-400 text-sm">Performance report and sales insights.</p>
      </div>
      <button
        class="flex items-center px-4 py-2 bg-charcoal-800 border border-charcoal-700 hover:bg-charcoal-700 text-grey-100 rounded-lg text-sm transition-colors"
      >
        <Download class="w-4 h-4 mr-2" />
        Export Report
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="bg-charcoal-900 p-6 rounded-xl border border-charcoal-800">
        <div class="flex justify-between items-start mb-4">
          <div class="p-3 bg-copper-500/10 rounded-lg text-copper-500">
            <TrendingUp class="w-6 h-6" />
          </div>
          <span class="text-xs font-medium text-green-500 bg-green-500/10 px-2 py-1 rounded-full">
            +{{ analyticsStore.growthPercentage }}% Growth
          </span>
        </div>
        <p class="text-grey-400 text-sm">Total Revenue (6 Months)</p>
        <h3 class="text-3xl font-bold text-white mt-1">
          {{ formatIDR(analyticsStore.totalRevenue) }}
        </h3>
      </div>

      <div class="bg-charcoal-900 p-6 rounded-xl border border-charcoal-800">
        <div class="flex justify-between items-start mb-4">
          <div class="p-3 bg-charcoal-800 rounded-lg text-grey-100">
            <Package class="w-6 h-6" />
          </div>
        </div>
        <p class="text-grey-400 text-sm">Artworks Sold</p>
        <h3 class="text-3xl font-bold text-white mt-1">
          {{ analyticsStore.totalItemsSold }}
          <span class="text-lg font-normal text-grey-500">pcs</span>
        </h3>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2 bg-charcoal-900 p-6 rounded-xl border border-charcoal-800">
        <h3 class="text-lg font-medium text-grey-100 mb-6">Sales Trend</h3>
        <div v-if="chartValues.length > 0">
          <SimpleLineChart :data="chartValues" :labels="chartLabels" />
        </div>
        <div v-else class="h-64 flex items-center justify-center text-grey-500">
          Loading data...
        </div>
      </div>

      <div class="bg-charcoal-900 p-6 rounded-xl border border-charcoal-800">
        <h3 class="text-lg font-medium text-grey-100 mb-6">Inventory Status</h3>
        <SimpleDonutChart :items="inventoryDistribution" />
      </div>
    </div>
  </div>
</template>
