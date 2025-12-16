<script setup lang="ts">
import type { Contact } from '@/types/contact'
import { Mail, Phone, MapPin, Building2, MoreHorizontal } from 'lucide-vue-next'

defineProps<{
  contact: Contact
}>()

// Helper untuk inisial nama jika tidak ada avatar
const getInitials = (name: string) => {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

const typeColors: Record<string, string> = {
  collector: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  gallery: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  curator: 'text-pink-400 bg-pink-400/10 border-pink-400/20',
  museum: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  artist: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
  other: 'text-grey-400 bg-grey-400/10 border-grey-400/20',
}
</script>

<template>
  <div
    class="group bg-charcoal-800 rounded-xl border border-charcoal-700 p-5 hover:border-copper-500/50 transition-all duration-300 hover:shadow-lg"
  >
    <div class="flex justify-between items-start mb-4">
      <div class="flex items-center gap-4">
        <div
          class="h-12 w-12 rounded-full overflow-hidden border border-charcoal-600 bg-charcoal-900 flex items-center justify-center text-grey-100 font-medium text-lg"
        >
          <img
            v-if="contact.avatarUrl"
            :src="contact.avatarUrl"
            class="w-full h-full object-cover"
          />
          <span v-else>{{ getInitials(contact.name) }}</span>
        </div>

        <div>
          <h3
            class="font-serif font-medium text-grey-100 group-hover:text-copper-500 transition-colors"
          >
            {{ contact.name }}
          </h3>
          <div class="flex items-center text-xs text-grey-400 mt-0.5">
            <Building2 v-if="contact.company" class="w-3 h-3 mr-1" />
            <span>{{ contact.company || 'Individual' }}</span>
          </div>
        </div>
      </div>

      <button class="text-charcoal-500 hover:text-grey-100">
        <MoreHorizontal class="w-5 h-5" />
      </button>
    </div>

    <div class="mb-4">
      <span
        class="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize"
        :class="typeColors[contact.type] || typeColors.other"
      >
        {{ contact.type }}
      </span>
    </div>

    <div class="space-y-2.5 text-sm text-grey-300">
      <div class="flex items-center gap-3">
        <Mail class="w-4 h-4 text-charcoal-500" />
        <span class="truncate">{{ contact.email }}</span>
      </div>
      <div class="flex items-center gap-3">
        <Phone class="w-4 h-4 text-charcoal-500" />
        <span>{{ contact.phone }}</span>
      </div>
      <div class="flex items-center gap-3">
        <MapPin class="w-4 h-4 text-charcoal-500" />
        <span>{{ contact.location }}</span>
      </div>
    </div>

    <div class="mt-5 pt-4 border-t border-charcoal-700/50 flex flex-wrap gap-2">
      <span
        v-for="tag in contact.tags.slice(0, 3)"
        :key="tag"
        class="text-xs text-charcoal-400 bg-charcoal-900 px-2 py-1 rounded"
      >
        #{{ tag }}
      </span>
      <span v-if="contact.tags.length > 3" class="text-xs text-charcoal-500 py-1">
        +{{ contact.tags.length - 3 }}
      </span>
    </div>
  </div>
</template>
