<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useArtworkStore } from '@/stores/artworkStore'
import ArtworkCard from '@/components/base/ArtworkCard.vue'
import ArtworkFormModal from '@/components/modules/artworks/ArtworkFormModal.vue'
import { Plus, Filter } from 'lucide-vue-next'
import type { ArtworkStatus } from '@/types/artwork'

const store = useArtworkStore()

// State untuk Modal
const isModalOpen = ref(false)

// Filter Tabs Config
const tabs: { label: string; value: ArtworkStatus | 'all' }[] = [
  { label: 'All Artworks', value: 'all' },
  { label: 'Concept', value: 'concept' },
  { label: 'In Process', value: 'wip' },
  { label: 'Completed', value: 'completed' },
  { label: 'Sold', value: 'sold' },
]

onMounted(() => {
  store.fetchArtworks()
})
</script>

<template>
  <div class="space-y-8 animate-fade-in">
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div
        class="flex space-x-1 bg-charcoal-900 p-1 rounded-lg border border-charcoal-800 overflow-x-auto max-w-full"
      >
        <button
          v-for="tab in tabs"
          :key="tab.value"
          @click="store.setFilter(tab.value)"
          class="px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 whitespace-nowrap"
          :class="
            store.filterStatus === tab.value
              ? 'bg-charcoal-800 text-grey-100 shadow-sm'
              : 'text-grey-400 hover:text-grey-100 hover:bg-charcoal-800/50'
          "
        >
          {{ tab.label }}
        </button>
      </div>

      <button
        @click="isModalOpen = true"
        class="flex items-center px-4 py-2 bg-copper-600 hover:bg-copper-500 text-white text-sm font-medium rounded-lg shadow-lg shadow-copper-900/20 transition-all transform hover:-translate-y-0.5"
      >
        <Plus class="w-4 h-4 mr-2" />
        New Artwork
      </button>
    </div>

    <!-- Loading State -->
    <div v-if="store.loading" class="flex justify-center py-20">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-copper-500"></div>
    </div>

    <!-- Empty State -->
    <div
      v-else-if="store.filteredArtworks.length === 0"
      class="text-center py-20 bg-charcoal-900/50 rounded-xl border border-charcoal-800 border-dashed"
    >
      <div class="flex justify-center mb-4">
        <Filter class="w-12 h-12 text-charcoal-700" />
      </div>
      <h3 class="text-lg font-medium text-grey-400">No artworks found</h3>
      <p class="text-charcoal-600 text-sm">Try adjusting your filters or create a new artwork.</p>
    </div>

    <!-- Grid -->
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <ArtworkCard v-for="artwork in store.filteredArtworks" :key="artwork.id" :artwork="artwork" />
    </div>

    <Teleport to="body">
      <ArtworkFormModal :is-open="isModalOpen" @close="isModalOpen = false" />
    </Teleport>
  </div>
</template>
