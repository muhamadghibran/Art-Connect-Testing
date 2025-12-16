<script setup lang="ts">
import { ref } from 'vue'
import { X, Save, Loader2 } from 'lucide-vue-next'
import { useArtworkStore } from '@/stores/artworkStore'
import type { Artwork } from '@/types/artwork'
import ImageUploader from '@/components/ui/ImageUploader.vue'

defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits(['close'])
const store = useArtworkStore()

// Initial State dengan Type Assertion yang aman
const initialFormState = (): Omit<Artwork, 'id' | 'createdAt'> => ({
  title: '',
  description: '',
  medium: '',
  yearCreated: new Date().getFullYear(),
  dimensions: { height: 0, width: 0, unit: 'cm' },
  price: 0,
  currency: 'IDR',
  status: 'concept',
  images: [],
  tags: [],
})

const formData = ref<Omit<Artwork, 'id' | 'createdAt'>>(initialFormState())
const isSubmitting = ref(false)
const tagInput = ref('')

const addTag = () => {
  const tag = tagInput.value.trim()
  if (tag && !formData.value.tags?.includes(tag)) {
    formData.value.tags = [...(formData.value.tags || []), tag]
  }
  tagInput.value = ''
}

const removeTag = (index: number) => {
  formData.value.tags?.splice(index, 1)
}

const handleSubmit = async () => {
  if (!formData.value.title || formData.value.price === undefined) {
    alert('Title and Price are required!')
    return
  }

  isSubmitting.value = true
  try {
    await store.createArtwork(formData.value as Omit<Artwork, 'id' | 'createdAt'>)
    // Reset Form
    formData.value = initialFormState()
    emit('close')
  } catch (e) {
    console.error(e)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4">
    <div class="absolute inset-0 bg-charcoal-950/80 backdrop-blur-sm" @click="$emit('close')"></div>

    <div
      class="relative bg-charcoal-900 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-charcoal-700 shadow-2xl flex flex-col animate-slide-up"
    >
      <div
        class="sticky top-0 bg-charcoal-900 z-10 flex justify-between items-center p-6 border-b border-charcoal-800"
      >
        <h2 class="text-xl font-serif font-semibold text-grey-100">Register New Artwork</h2>
        <button @click="$emit('close')" class="text-grey-400 hover:text-white">
          <X class="w-6 h-6" />
        </button>
      </div>

      <form @submit.prevent="handleSubmit" class="p-6 space-y-8">
        <ImageUploader v-model="formData.images" />

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="space-y-2">
            <label class="text-sm font-medium text-grey-400"
              >Title <span class="text-copper-500">*</span></label
            >
            <input
              v-model="formData.title"
              type="text"
              required
              class="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg px-4 py-2.5 text-grey-100 focus:border-copper-500 focus:ring-1 focus:ring-copper-500 outline-none"
              placeholder="e.g. The Silent Void"
            />
          </div>

          <div class="space-y-2">
            <label class="text-sm font-medium text-grey-400">Status</label>
            <select
              v-model="formData.status"
              class="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg px-4 py-2.5 text-grey-100 focus:border-copper-500 outline-none"
            >
              <option value="concept">Concept</option>
              <option value="wip">In Process (WIP)</option>
              <option value="completed">Completed</option>
              <option value="sold">Sold</option>
            </select>
          </div>
        </div>

        <div class="space-y-2">
          <label class="text-sm font-medium text-grey-400">Description</label>
          <textarea
            v-model="formData.description"
            rows="3"
            class="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg px-4 py-2.5 text-grey-100 focus:border-copper-500 outline-none resize-none"
          ></textarea>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="space-y-2">
            <label class="text-sm font-medium text-grey-400">Medium</label>
            <input
              v-model="formData.medium"
              type="text"
              class="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg px-4 py-2.5 text-grey-100 focus:border-copper-500 outline-none"
              placeholder="e.g. Oil on Canvas"
            />
          </div>
          <div class="space-y-2">
            <label class="text-sm font-medium text-grey-400">Year</label>
            <input
              v-model="formData.yearCreated"
              type="number"
              class="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg px-4 py-2.5 text-grey-100 focus:border-copper-500 outline-none"
            />
          </div>
          <div class="space-y-2">
            <label class="text-sm font-medium text-grey-400">Price (IDR)</label>
            <input
              v-model="formData.price"
              type="number"
              class="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg px-4 py-2.5 text-grey-100 focus:border-copper-500 outline-none"
              placeholder="0"
            />
          </div>
        </div>

        <div class="space-y-2">
          <label class="text-sm font-medium text-grey-400">Tags</label>
          <div
            class="flex flex-wrap gap-2 p-2 bg-charcoal-950 border border-charcoal-700 rounded-lg min-h-[46px]"
          >
            <span
              v-for="(tag, index) in formData.tags"
              :key="index"
              class="bg-charcoal-800 text-copper-500 px-2 py-1 rounded text-sm flex items-center"
            >
              #{{ tag }}
              <button @click.prevent="removeTag(index)" class="ml-1 hover:text-white">
                <X class="w-3 h-3" />
              </button>
            </span>
            <input
              v-model="tagInput"
              @keydown.enter.prevent="addTag"
              @keydown.tab.prevent="addTag"
              type="text"
              class="bg-transparent outline-none flex-1 min-w-[100px] text-grey-100 placeholder-charcoal-600"
              placeholder="Type & press enter..."
            />
          </div>
        </div>
      </form>

      <div
        class="sticky bottom-0 bg-charcoal-900 p-6 border-t border-charcoal-800 flex justify-end gap-3"
      >
        <button
          @click="$emit('close')"
          class="px-6 py-2.5 text-sm font-medium text-grey-400 hover:text-white transition-colors"
        >
          Cancel
        </button>
        <button
          @click="handleSubmit"
          :disabled="isSubmitting"
          class="flex items-center px-6 py-2.5 bg-copper-600 hover:bg-copper-500 text-white text-sm font-medium rounded-lg shadow-lg shadow-copper-900/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Loader2 v-if="isSubmitting" class="w-4 h-4 mr-2 animate-spin" />
          <Save v-else class="w-4 h-4 mr-2" />
          Save Artwork
        </button>
      </div>
    </div>
  </div>
</template>
