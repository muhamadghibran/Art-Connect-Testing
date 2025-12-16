<script setup lang="ts">
import { ref } from 'vue'
import { UploadCloud, X, Star } from 'lucide-vue-next'
import type { ArtworkImage } from '@/types/artwork'

const props = defineProps<{
  modelValue: ArtworkImage[]
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: ArtworkImage[]): void
}>()

const isDragging = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)

const handleFiles = (files: FileList | null) => {
  if (!files) return

  const newImages: ArtworkImage[] = []

  Array.from(files).forEach((file) => {
    if (file.size > 10 * 1024 * 1024) {
      alert(`File ${file.name} terlalu besar (Max 10MB)`)
      return
    }
    if (!file.type.startsWith('image/')) return

    const url = URL.createObjectURL(file)
    newImages.push({
      url,
      isPrimary: props.modelValue.length === 0 && newImages.length === 0,
      caption: file.name,
      file, // Simpan referensi file asli
    })
  })

  emit('update:modelValue', [...props.modelValue, ...newImages])
}

const removeImage = (index: number) => {
  const updated = [...props.modelValue]
  updated.splice(index, 1)
  if (updated.length > 0 && !updated.some((img) => img.isPrimary) && updated[0]) {
    updated[0].isPrimary = true
  }
  emit('update:modelValue', updated)
}

const setPrimary = (index: number) => {
  const updated = props.modelValue.map((img, i) => ({
    ...img,
    isPrimary: i === index,
  }))
  emit('update:modelValue', updated)
}

const triggerInput = () => fileInput.value?.click()
</script>

<template>
  <div class="space-y-4">
    <label class="block text-sm font-medium text-grey-400">Artwork Images</label>

    <div
      @dragenter.prevent="isDragging = true"
      @dragleave.prevent="isDragging = false"
      @dragover.prevent
      @drop.prevent="
        isDragging = false
        handleFiles($event.dataTransfer?.files || null)
      "
      @click="triggerInput"
      class="border-2 border-dashed rounded-xl p-8 transition-all duration-200 cursor-pointer flex flex-col items-center justify-center text-center group"
      :class="
        isDragging
          ? 'border-copper-500 bg-copper-500/10'
          : 'border-charcoal-700 hover:border-charcoal-500 hover:bg-charcoal-800'
      "
    >
      <input
        ref="fileInput"
        type="file"
        multiple
        accept="image/*"
        class="hidden"
        @change="handleFiles(($event.target as HTMLInputElement).files)"
      />

      <div class="bg-charcoal-800 p-3 rounded-full mb-3 group-hover:scale-110 transition-transform">
        <UploadCloud class="w-6 h-6 text-copper-500" />
      </div>
      <p class="text-grey-100 font-medium">Click to upload or drag and drop</p>
      <p class="text-xs text-charcoal-600 mt-1">SVG, PNG, JPG or WEBP (max. 10MB)</p>
    </div>

    <div v-if="modelValue.length > 0" class="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <div
        v-for="(image, index) in modelValue"
        :key="index"
        class="relative group aspect-square rounded-lg overflow-hidden border border-charcoal-700 bg-charcoal-900"
        :class="{ 'ring-2 ring-copper-500': image.isPrimary }"
      >
        <img :src="image.url" class="w-full h-full object-cover" />

        <div
          class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2"
        >
          <button
            @click.stop="setPrimary(index)"
            title="Set as Primary"
            class="p-1.5 rounded-full hover:bg-charcoal-700 text-white transition-colors"
            :class="{ 'text-copper-500': image.isPrimary }"
          >
            <Star class="w-4 h-4" :fill="image.isPrimary ? 'currentColor' : 'none'" />
          </button>
          <button
            @click.stop="removeImage(index)"
            title="Remove"
            class="p-1.5 rounded-full hover:bg-red-500/20 text-white hover:text-red-500 transition-colors"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <div
          v-if="image.isPrimary"
          class="absolute top-2 left-2 bg-copper-500 text-black text-[10px] font-bold px-2 py-0.5 rounded-full"
        >
          MAIN
        </div>
      </div>
    </div>
  </div>
</template>
