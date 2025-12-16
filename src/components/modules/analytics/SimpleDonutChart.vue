<script setup lang="ts">
import { computed } from 'vue'

interface ChartItem {
  label: string
  value: number
  color: string
}

const props = defineProps<{
  items: ChartItem[]
}>()

const total = computed(() => props.items.reduce((acc, curr) => acc + curr.value, 0))

// Logic menghitung stroke-dasharray untuk lingkaran
const segments = computed(() => {
  let cumulativePercent = 0

  return props.items.map((item) => {
    const percent = item.value / total.value
    const dashArray = `${percent * 100} 100` // Keliling lingkaran 100 (normalized)
    const dashOffset = `-${cumulativePercent * 100}`
    cumulativePercent += percent

    return {
      ...item,
      dashArray,
      dashOffset,
    }
  })
})
</script>

<template>
  <div class="flex flex-col items-center">
    <div class="relative w-48 h-48">
      <svg viewBox="0 0 42 42" class="w-full h-full transform -rotate-90">
        <circle
          cx="21"
          cy="21"
          r="15.915"
          fill="transparent"
          stroke="#252525"
          stroke-width="5"
        ></circle>

        <circle
          v-for="(segment, index) in segments"
          :key="index"
          cx="21"
          cy="21"
          r="15.915"
          fill="transparent"
          :stroke="segment.color"
          stroke-width="5"
          :stroke-dasharray="segment.dashArray"
          :stroke-dashoffset="segment.dashOffset"
          class="transition-all duration-500 hover:opacity-80"
        ></circle>
      </svg>

      <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span class="text-3xl font-bold text-grey-100">{{ total }}</span>
        <span class="text-xs text-grey-400">Works</span>
      </div>
    </div>

    <div class="mt-6 w-full space-y-2">
      <div
        v-for="item in items"
        :key="item.label"
        class="flex items-center justify-between text-sm"
      >
        <div class="flex items-center">
          <span class="w-3 h-3 rounded-full mr-2" :style="{ backgroundColor: item.color }"></span>
          <span class="text-grey-300">{{ item.label }}</span>
        </div>
        <span class="font-mono text-grey-100">{{ item.value }}</span>
      </div>
    </div>
  </div>
</template>
