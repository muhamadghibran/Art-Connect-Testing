<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Bell, Search } from 'lucide-vue-next'

const route = useRoute()

// Computed property dengan return type eksplisit string
const pageTitle = computed<string>(() => {
  return (route.meta.title as string) || 'Overview'
})
</script>

<template>
  <header
    class="h-20 bg-charcoal-950/80 backdrop-blur-md border-b border-charcoal-800 sticky top-0 z-40 px-8 flex items-center justify-between"
  >
    <div>
      <h2 class="text-2xl font-serif font-semibold text-grey-100">
        {{ pageTitle }}
      </h2>
    </div>

    <div class="flex items-center space-x-6">
      <div class="relative hidden md:block">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal-600" />
        <input
          type="text"
          placeholder="Search artworks, contacts..."
          class="bg-charcoal-900 border border-charcoal-700 text-grey-100 text-sm rounded-full pl-10 pr-4 py-2 focus:outline-none focus:border-copper-500 focus:ring-1 focus:ring-copper-500 transition-all w-64"
        />
      </div>

      <button class="relative text-grey-400 hover:text-copper-500 transition-colors">
        <Bell class="h-6 w-6" />
        <span
          class="absolute top-0 right-0 h-2 w-2 bg-copper-500 rounded-full border-2 border-charcoal-950"
        ></span>
      </button>

      <div class="flex items-center space-x-3 pl-6 border-l border-charcoal-800">
        <div class="text-right hidden md:block">
          <p class="text-sm font-medium text-grey-100">Akbar Rizky</p>
          <p class="text-xs text-grey-400">Visual Artist</p>
        </div>
        <div
          class="h-10 w-10 rounded-full bg-charcoal-800 border border-charcoal-700 overflow-hidden"
        >
          <img
            src="https://ui-avatars.com/api/?name=Akbar+Rizky&background=d97706&color=fff"
            alt="User"
          />
        </div>
      </div>
    </div>
  </header>
</template>
