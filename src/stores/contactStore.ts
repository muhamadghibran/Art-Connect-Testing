// src/stores/contactStore.ts
import { defineStore } from 'pinia'
import type { Contact, ContactType } from '@/types/contact'
import { contactService } from '@/services/mock/contactService'

interface ContactState {
  items: Contact[]
  loading: boolean
  filterType: ContactType | 'all'
  searchQuery: string
}

export const useContactStore = defineStore('contact', {
  state: (): ContactState => ({
    items: [],
    loading: false,
    filterType: 'all',
    searchQuery: '',
  }),

  getters: {
    filteredContacts: (state): Contact[] => {
      return state.items.filter((contact) => {
        const matchesType = state.filterType === 'all' || contact.type === state.filterType
        const query = state.searchQuery.toLowerCase()
        const matchesSearch =
          contact.name.toLowerCase().includes(query) ||
          contact.company?.toLowerCase().includes(query) ||
          contact.tags.some((tag) => tag.toLowerCase().includes(query))

        return matchesType && matchesSearch
      })
    },

    // Grouping untuk statistik sederhana
    countsByType: (state) => {
      const counts: Record<string, number> = {}
      state.items.forEach((item) => {
        counts[item.type] = (counts[item.type] || 0) + 1
      })
      return counts
    },
  },

  actions: {
    async fetchContacts() {
      if (this.items.length > 0) return // Cache simple

      this.loading = true
      try {
        const data = await contactService.getContacts()
        this.items = data
      } catch (error) {
        console.error('Failed to fetch contacts', error)
      } finally {
        this.loading = false
      }
    },

    setFilter(type: ContactType | 'all') {
      this.filterType = type
    },
  },
})
