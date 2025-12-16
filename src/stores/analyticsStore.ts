// src/stores/analyticsStore.ts
import { defineStore } from 'pinia'
import { analyticsService, type SalesData } from '@/services/mock/analyticsService'

interface AnalyticsState {
  salesHistory: SalesData[]
  loading: boolean
}

export const useAnalyticsStore = defineStore('analytics', {
  state: (): AnalyticsState => ({
    salesHistory: [],
    loading: false,
  }),

  getters: {
    totalRevenue: (state) => {
      return state.salesHistory.reduce((acc, curr) => acc + curr.amount, 0)
    },

    totalItemsSold: (state) => {
      return state.salesHistory.reduce((acc, curr) => acc + curr.itemsSold, 0)
    },

    // Menghitung persentase kenaikan dari bulan lalu
    growthPercentage: (state) => {
      if (state.salesHistory.length < 2) return 0
      const lastMonthData = state.salesHistory[state.salesHistory.length - 1]
      const prevMonthData = state.salesHistory[state.salesHistory.length - 2]

      if (!lastMonthData || !prevMonthData) return 0

      const lastMonth = lastMonthData.amount
      const prevMonth = prevMonthData.amount

      if (prevMonth === 0) return 100
      return Math.round(((lastMonth - prevMonth) / prevMonth) * 100)
    },
  },

  actions: {
    async fetchAnalytics() {
      this.loading = true
      try {
        const data = await analyticsService.getSalesHistory()
        this.salesHistory = data
      } catch (error) {
        console.error('Failed to fetch analytics', error)
      } finally {
        this.loading = false
      }
    },
  },
})
