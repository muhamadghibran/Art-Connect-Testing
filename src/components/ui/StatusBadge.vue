<script setup lang="ts">
import type { ArtworkStatus } from '@/types/artwork'

defineProps<{
  status: ArtworkStatus
}>()

const colorClasses: Record<ArtworkStatus, string> = {
  concept: 'bg-status-concept/10 text-status-concept border-status-concept/20',
  wip: 'bg-status-process/10 text-status-process border-status-process/20',
  completed: 'bg-status-finished/10 text-status-finished border-status-finished/20',
  sold: 'bg-status-sold/10 text-status-sold border-status-sold/20',
  exhibition: 'bg-grey-100/10 text-grey-100 border-grey-100/20',
}

const labels: Record<ArtworkStatus, string> = {
  concept: 'Concept',
  wip: 'In Process',
  completed: 'Available',
  sold: 'Sold',
  exhibition: 'On Show',
}
</script>

<template>
  <span
    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border"
    :class="colorClasses[status]"
  >
    {{ labels[status] }}
  </span>
</template>
