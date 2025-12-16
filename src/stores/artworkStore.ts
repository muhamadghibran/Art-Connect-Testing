// src/stores/artworkStore.ts
import { defineStore } from 'pinia'
import { v4 as uuidv4 } from 'uuid'
import type { Artwork, ArtworkStatus } from '@/types/artwork'
import { artworkService } from '@/services/mock/artworkService'

interface ArtworkState {
  items: Artwork[]
  loading: boolean
  filterStatus: ArtworkStatus | 'all'
  searchQuery: string
}

export const useArtworkStore = defineStore('artwork', {
  state: (): ArtworkState => ({
    items: [],
    loading: false,
    filterStatus: 'all',
    searchQuery: '',
  }),

  getters: {
    filteredArtworks: (state): Artwork[] => {
      return state.items.filter((art) => {
        const matchesStatus = state.filterStatus === 'all' || art.status === state.filterStatus
        const matchesSearch = art.title.toLowerCase().includes(state.searchQuery.toLowerCase())
        return matchesStatus && matchesSearch
      })
    },

    // Group artworks by status for Kanban Board
    artworksByStatus: (state) => (status: ArtworkStatus) => {
      return state.items.filter((item) => item.status === status)
    },

    stats: (state) => {
      return {
        total: state.items.length,
        value: state.items.reduce((acc, curr) => acc + curr.price, 0),
      }
    },
  },

  actions: {
    async fetchArtworks() {
      // Prevent fetching if already loaded to keep local changes in mock
      if (this.items.length > 0) return

      this.loading = true
      try {
        const data = await artworkService.getArtworks()
        this.items = data
      } catch (error) {
        console.error('Failed to fetch artworks', error)
      } finally {
        this.loading = false
      }
    },

    setFilter(status: ArtworkStatus | 'all') {
      this.filterStatus = status
    },

    async createArtwork(newArtwork: Omit<Artwork, 'id' | 'createdAt'>) {
      this.loading = true
      try {
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const artwork: Artwork = {
          ...newArtwork,
          id: `art-${uuidv4()}`,
          createdAt: new Date().toISOString(),
        }

        this.items.unshift(artwork)
        return artwork
      } finally {
        this.loading = false
      }
    },

    updateArtworkStatus(artworkId: string, newStatus: ArtworkStatus) {
      const index = this.items.findIndex((a) => a.id === artworkId)
      if (index !== -1 && this.items[index]) {
        const item = this.items[index]
        if (item) {
          item.status = newStatus
          console.log(`Updated ${artworkId} to ${newStatus}`)
        }
      }
    },
  },
})
