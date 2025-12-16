<script setup lang="ts">
import { onMounted } from 'vue'
import { useArtworkStore } from '@/stores/artworkStore'
import PipelineCard from '@/components/modules/pipeline/PipelineCard.vue'
import type { ArtworkStatus } from '@/types/artwork'
import { GitMerge } from 'lucide-vue-next'

const store = useArtworkStore()

const columns: { id: ArtworkStatus; label: string; color: string }[] = [
  { id: 'concept', label: 'Concept', color: 'bg-status-concept' },
  { id: 'wip', label: 'In Process', color: 'bg-status-process' },
  { id: 'completed', label: 'Completed', color: 'bg-status-finished' },
  { id: 'exhibition', label: 'Exhibition', color: 'bg-grey-400' },
  { id: 'sold', label: 'Sold', color: 'bg-status-sold' },
]

onMounted(() => {
  store.fetchArtworks()
})

const onDragStart = (event: DragEvent, artworkId: string) => {
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = 'move'
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('artworkId', artworkId)
  }
}

const onDrop = (event: DragEvent, status: ArtworkStatus) => {
  const artworkId = event.dataTransfer?.getData('artworkId')
  if (artworkId) {
    store.updateArtworkStatus(artworkId, status)
  }
}
</script>

<template>
  <div class="h-[calc(100vh-8rem)] flex flex-col animate-fade-in">
    <div class="flex items-center justify-between mb-6">
      <div class="flex items-center gap-3">
        <div class="p-2 bg-charcoal-800 rounded-lg border border-charcoal-700">
          <GitMerge class="w-5 h-5 text-copper-500" />
        </div>
        <div>
          <h2 class="text-xl font-serif font-semibold text-grey-100">Production Pipeline</h2>
          <p class="text-sm text-grey-400">Track your artwork lifecycle from concept to sale.</p>
        </div>
      </div>

      <div
        class="flex items-center gap-2 text-sm text-charcoal-500 bg-charcoal-900 px-3 py-1.5 rounded-full border border-charcoal-800"
      >
        <span class="w-2 h-2 rounded-full bg-copper-500 animate-pulse"></span>
        <span>Auto-save active</span>
      </div>
    </div>

    <div class="flex-1 flex gap-4 overflow-x-auto pb-4">
      <div
        v-for="col in columns"
        :key="col.id"
        class="shrink-0 w-72 flex flex-col bg-charcoal-900 rounded-xl border border-charcoal-800"
        @dragover.prevent
        @dragenter.prevent
        @drop="onDrop($event, col.id)"
      >
        <div class="p-4 flex items-center justify-between border-b border-charcoal-800">
          <div class="flex items-center gap-2">
            <div class="w-2 h-2 rounded-full" :class="col.color"></div>
            <h3 class="font-medium text-sm text-grey-100">{{ col.label }}</h3>
          </div>
          <span
            class="bg-charcoal-800 text-grey-400 text-xs px-2 py-0.5 rounded-full border border-charcoal-700"
          >
            {{ store.artworksByStatus(col.id).length }}
          </span>
        </div>

        <div class="flex-1 p-3 overflow-y-auto min-h-[150px]">
          <div class="space-y-3">
            <PipelineCard
              v-for="artwork in store.artworksByStatus(col.id)"
              :key="artwork.id"
              :artwork="artwork"
              @dragstart="onDragStart($event, artwork.id)"
            />
          </div>

          <div
            v-if="store.artworksByStatus(col.id).length === 0"
            class="h-full flex flex-col items-center justify-center text-charcoal-600 border-2 border-dashed border-charcoal-800/50 rounded-lg m-1 py-8"
          >
            <p class="text-xs font-medium">No items</p>
            <p class="text-[10px] opacity-70">Drop here</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
