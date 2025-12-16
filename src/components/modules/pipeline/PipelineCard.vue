<script setup lang="ts">
import { computed } from 'vue'
import type { Artwork } from '@/types/artwork'
import { Clock } from 'lucide-vue-next'

const props = defineProps<{
  artwork: Artwork
}>()

const formattedPrice = computed(() => {
  if (props.artwork.price >= 1000000) {
    return (props.artwork.price / 1000000).toFixed(1).replace(/\.0$/, '') + 'jt'
  }
  return new Intl.NumberFormat('id-ID').format(props.artwork.price)
})
</script>

<template>
  <div
    class="bg-charcoal-800 rounded-lg border border-charcoal-700 p-3 shadow-sm hover:border-copper-500/50 hover:shadow-md cursor-grab active:cursor-grabbing group transition-all duration-200"
    draggable="true"
  >
    <div class="flex gap-3 mb-3">
      <div class="h-12 w-12 rounded-md bg-charcoal-900 overflow-hidden shrink-0">
        <img
          :src="artwork.images.find((img) => img.isPrimary)?.url"
          class="w-full h-full object-cover"
          alt="Thumbnail"
        />
      </div>
      <div class="min-w-0 flex-1">
        <h4
          class="text-sm font-medium text-grey-100 truncate group-hover:text-copper-500 transition-colors"
        >
          {{ artwork.title }}
        </h4>
        <p class="text-xs text-grey-400 truncate">{{ artwork.medium }}</p>
      </div>
    </div>

    <div class="flex items-center justify-between pt-2 border-t border-charcoal-700/50">
      <div class="flex items-center text-xs text-grey-400">
        <Clock class="w-3 h-3 mr-1" />
        <span>{{ artwork.yearCreated }}</span>
      </div>
      <div class="flex items-center text-xs font-mono font-medium text-copper-500">
        <span class="text-charcoal-500 mr-0.5">Rp</span>
        {{ formattedPrice }}
      </div>
    </div>
  </div>
</template>
