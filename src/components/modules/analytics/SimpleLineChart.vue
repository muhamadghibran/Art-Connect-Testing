<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  data: number[]
  labels: string[]
  color?: string // Hex color
}>()

const chartHeight = 200
const chartWidth = 600

// Menghitung titik koordinat SVG (Polyline Points)
const points = computed(() => {
  if (props.data.length === 0) return ''

  const maxVal = Math.max(...props.data) || 1
  const stepX = chartWidth / (props.data.length - 1)

  return props.data
    .map((val, index) => {
      const x = index * stepX
      // Balik koordinat Y karena SVG 0,0 ada di kiri atas
      const y = chartHeight - (val / maxVal) * (chartHeight - 20)
      return `${x},${y}`
    })
    .join(' ')
})

// Area Fill di bawah garis (Gradient)
const areaPoints = computed(() => {
  return `${points.value} ${chartWidth},${chartHeight} 0,${chartHeight}`
})
</script>

<template>
  <div class="w-full h-full relative">
    <svg viewBox="0 0 600 240" preserveAspectRatio="none" class="w-full h-64 overflow-visible">
      <defs>
        <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="#d97706" stop-opacity="0.3" />
          <stop offset="100%" stop-color="#d97706" stop-opacity="0" />
        </linearGradient>
      </defs>

      <polygon :points="areaPoints" fill="url(#chartGradient)" />

      <polyline
        :points="points"
        fill="none"
        stroke="#d97706"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="drop-shadow-lg"
      />

      <g v-for="(val, index) in data" :key="index">
        <circle
          :cx="index * (chartWidth / (data.length - 1))"
          :cy="chartHeight - (val / (Math.max(...data) || 1)) * (chartHeight - 20)"
          r="4"
          fill="#1a1a1a"
          stroke="#d97706"
          stroke-width="2"
          class="hover:r-6 transition-all duration-200 cursor-pointer"
        >
          <title>{{ labels[index] }}: {{ val.toLocaleString() }}</title>
        </circle>
      </g>
    </svg>

    <div class="flex justify-between mt-2 px-2 text-xs text-grey-400 font-mono">
      <span v-for="label in labels" :key="label">{{ label }}</span>
    </div>
  </div>
</template>
