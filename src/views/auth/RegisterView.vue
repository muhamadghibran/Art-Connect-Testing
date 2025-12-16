<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import AuthLayout from '@/components/layout/AuthLayout.vue'
import { Loader2 } from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()

const fullName = ref('')
const email = ref('')
const password = ref('')

const handleRegister = async () => {
  const success = await authStore.register(fullName.value, email.value, password.value)
  if (success) {
    router.push('/dashboard')
  }
}
</script>

<template>
  <AuthLayout>
    <div class="space-y-6">
      <div>
        <h2 class="text-xl font-semibold text-grey-100">Create Account</h2>
        <p class="text-sm text-grey-400 mt-1">Start your journey with ArtConnect.</p>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-5">
        <div class="space-y-2">
          <label class="text-sm font-medium text-grey-300">Full Name</label>
          <input
            v-model="fullName"
            type="text"
            required
            placeholder="e.g. Basuki Abdullah"
            class="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg px-4 py-3 text-grey-100 placeholder-charcoal-600 focus:border-copper-500 focus:ring-1 focus:ring-copper-500 outline-none transition-all"
          />
        </div>

        <div class="space-y-2">
          <label class="text-sm font-medium text-grey-300">Email Address</label>
          <input
            v-model="email"
            type="email"
            required
            placeholder="artist@example.com"
            class="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg px-4 py-3 text-grey-100 placeholder-charcoal-600 focus:border-copper-500 focus:ring-1 focus:ring-copper-500 outline-none transition-all"
          />
        </div>

        <div class="space-y-2">
          <label class="text-sm font-medium text-grey-300">Password</label>
          <input
            v-model="password"
            type="password"
            required
            placeholder="Create a strong password"
            class="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg px-4 py-3 text-grey-100 placeholder-charcoal-600 focus:border-copper-500 focus:ring-1 focus:ring-copper-500 outline-none transition-all"
          />
        </div>

        <button
          type="submit"
          :disabled="authStore.loading"
          class="w-full flex items-center justify-center py-3 px-4 bg-copper-600 hover:bg-copper-500 text-white font-medium rounded-lg shadow-lg shadow-copper-900/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Loader2 v-if="authStore.loading" class="w-5 h-5 animate-spin mr-2" />
          <span v-else>Create Account</span>
        </button>
      </form>

      <div class="text-center text-sm text-grey-400">
        Already have an account?
        <router-link to="/auth/login" class="text-copper-500 hover:text-copper-400 font-medium">
          Sign In
        </router-link>
      </div>
    </div>
  </AuthLayout>
</template>
