<script setup lang="ts">
// Layout Wrapper untuk halaman Login/Register
</script>

<template>
  <div class="min-h-screen flex bg-charcoal-950">
    <div class="hidden lg:flex w-1/2 relative overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=1200&auto=format&fit=crop"
        class="absolute inset-0 w-full h-full object-cover"
        alt="Artistic Background"
      />
      <div
        class="absolute inset-0 bg-linear-to-t from-charcoal-950 via-charcoal-950/40 to-transparent"
      ></div>

      <div class="relative z-10 flex flex-col justify-end p-12 w-full">
        <h2 class="text-4xl font-serif font-bold text-white mb-4">
          "Art is not what you see, but what you make others see."
        </h2>
        <p class="text-copper-500 font-medium">— Edgar Degas</p>
      </div>
    </div>

    <div class="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 animate-fade-in">
      <div class="w-full max-w-md space-y-8">
        <div class="text-center">
          <h1 class="text-3xl font-serif font-bold tracking-tight text-white">
            Art<span class="text-copper-500">Connect</span>.
          </h1>
          <p class="mt-2 text-sm text-grey-400">One Workspace for Your Art</p>
        </div>

        <div
          class="bg-charcoal-900/50 p-8 rounded-2xl border border-charcoal-800 shadow-xl backdrop-blur-sm"
        >
          <slot></slot>
        </div>

        <p class="text-center text-xs text-charcoal-600">
          &copy; 2024 ArtConnect Studio. All rights reserved.
        </p>
      </div>
    </div>
  </div>
</template>
