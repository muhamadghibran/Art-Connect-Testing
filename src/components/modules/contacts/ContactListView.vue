<script setup lang="ts">
import { onMounted } from 'vue'
import { useContactStore } from '@/stores/contactStore'
import ContactCard from '@/components/modules/contacts/ContactCard.vue'
import { Search, Plus, Users } from 'lucide-vue-next'
import type { ContactType } from '@/types/contact'

const store = useContactStore()

const tabs: { label: string; value: ContactType | 'all' }[] = [
  { label: 'All Network', value: 'all' },
  { label: 'Collectors', value: 'collector' },
  { label: 'Galleries', value: 'gallery' },
  { label: 'Curators', value: 'curator' },
  { label: 'Museums', value: 'museum' },
]

onMounted(() => {
  store.fetchContacts()
})
</script>

<template>
  <div class="space-y-6 animate-fade-in">
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h2 class="text-2xl font-serif font-semibold text-grey-100">Network</h2>
        <p class="text-grey-400 text-sm mt-1">
          Manage your relationships with collectors and partners.
        </p>
      </div>

      <button
        class="flex items-center px-4 py-2 bg-copper-600 hover:bg-copper-500 text-white text-sm font-medium rounded-lg shadow-lg shadow-copper-900/20 transition-all transform hover:-translate-y-0.5"
      >
        <Plus class="w-4 h-4 mr-2" />
        Add Contact
      </button>
    </div>

    <div
      class="flex flex-col lg:flex-row gap-4 justify-between items-center bg-charcoal-900 p-2 rounded-xl border border-charcoal-800"
    >
      <div class="flex space-x-1 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-hide">
        <button
          v-for="tab in tabs"
          :key="tab.value"
          @click="store.setFilter(tab.value)"
          class="px-4 py-2 text-sm font-medium rounded-lg transition-all whitespace-nowrap"
          :class="
            store.filterType === tab.value
              ? 'bg-charcoal-800 text-grey-100 shadow-sm'
              : 'text-grey-400 hover:text-grey-100 hover:bg-charcoal-800/50'
          "
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="relative w-full lg:w-72">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal-500" />
        <input
          v-model="store.searchQuery"
          type="text"
          placeholder="Search by name, company, or tag..."
          class="w-full bg-charcoal-950 border border-charcoal-700 text-grey-100 text-sm rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-copper-500 transition-all"
        />
      </div>
    </div>

    <div v-if="store.loading" class="flex justify-center py-20">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-copper-500"></div>
    </div>

    <div
      v-else-if="store.filteredContacts.length === 0"
      class="text-center py-20 bg-charcoal-900/50 rounded-xl border border-charcoal-800 border-dashed"
    >
      <Users class="w-12 h-12 text-charcoal-700 mx-auto mb-4" />
      <h3 class="text-lg font-medium text-grey-400">No contacts found</h3>
      <p class="text-charcoal-600 text-sm">Try adjusting your search or filters.</p>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      <ContactCard v-for="contact in store.filteredContacts" :key="contact.id" :contact="contact" />
    </div>
  </div>
</template>
