<script setup lang="ts">
import type { Artwork } from '@/types/artwork'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import { MoreHorizontal } from 'lucide-vue-next'

defineProps<{
  artwork: Artwork
}>()

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
}
</script>

<template>
  <div
    class="group bg-charcoal-800 rounded-xl border border-charcoal-700 overflow-hidden hover:border-copper-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-black/50"
  >
    <div class="relative aspect-4/5 overflow-hidden bg-charcoal-900">
      <img
        :src="artwork.images.find((img) => img.isPrimary)?.url"
        :alt="artwork.title"
        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div
        class="absolute inset-0 bg-linear-to-t from-charcoal-900/90 via-transparent to-transparent opacity-60"
      ></div>
      <div class="absolute top-3 left-3">
        <StatusBadge :status="artwork.status" />
      </div>
    </div>

    <div class="p-4">
      <div class="flex justify-between items-start mb-2">
        <div>
          <h3
            class="font-serif text-lg font-medium text-grey-100 line-clamp-1 group-hover:text-copper-500 transition-colors"
          >
            {{ artwork.title }}
          </h3>
          <p class="text-xs text-grey-400">{{ artwork.medium }} • {{ artwork.yearCreated }}</p>
        </div>

        <button class="text-charcoal-500 hover:text-grey-100 transition-colors">
          <MoreHorizontal class="w-5 h-5" />
        </button>
      </div>

      <div class="mt-4 flex items-center justify-between border-t border-charcoal-700 pt-3">
        <p class="text-sm font-semibold text-grey-100">
          {{ formatCurrency(artwork.price) }}
        </p>
        <span class="text-xs text-charcoal-600 font-mono">
          {{ artwork.dimensions.height }}x{{ artwork.dimensions.width
          }}{{ artwork.dimensions.unit }}
        </span>
      </div>
    </div>
  </div>
</template>
