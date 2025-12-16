<script setup lang="ts">
import AppSidebar from './AppSidebar.vue'
import AppTopBar from './AppTopBar.vue'
</script>

<template>
  <div class="min-h-screen bg-charcoal-950 flex">
    <AppSidebar />
    <div class="flex-1 ml-64 flex flex-col min-h-screen transition-all duration-300">
      <AppTopBar />
      <main class="flex-1 p-8 overflow-x-hidden">
        <router-view v-slot="{ Component }">
          <transition name="page" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>
