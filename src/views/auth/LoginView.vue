<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import AuthLayout from '@/components/layout/AuthLayout.vue'
import { Loader2, AlertCircle } from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')

const handleLogin = async () => {
  if (!email.value || !password.value) return

  const success = await authStore.login(email.value, password.value)
  if (success) {
    router.push('/dashboard')
  }
}

const handleGuestLogin = async () => {
  const success = await authStore.loginAsGuest()
  if (success) {
    router.push('/dashboard')
  }
}
</script>

<template>
  <AuthLayout>
    <div class="space-y-6">
      <div>
        <h2 class="text-xl font-semibold text-grey-100">Welcome Back</h2>
        <p class="text-sm text-grey-400 mt-1">Sign in to manage your studio.</p>
      </div>

      <div
        v-if="authStore.error"
        class="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2 text-red-500 text-sm"
      >
        <AlertCircle class="w-4 h-4" />
        <span>{{ authStore.error }}</span>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-5">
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
          <div class="flex justify-between items-center">
            <label class="text-sm font-medium text-grey-300">Password</label>
            <a href="#" class="text-xs text-copper-500 hover:text-copper-400">Forgot Password?</a>
          </div>
          <input
            v-model="password"
            type="password"
            required
            placeholder="••••••••"
            class="w-full bg-charcoal-950 border border-charcoal-700 rounded-lg px-4 py-3 text-grey-100 placeholder-charcoal-600 focus:border-copper-500 focus:ring-1 focus:ring-copper-500 outline-none transition-all"
          />
        </div>

        <div class="space-y-4">
          <button
            type="submit"
            :disabled="authStore.loading"
            class="w-full flex items-center justify-center py-3 px-4 bg-copper-600 hover:bg-copper-500 text-white font-medium rounded-lg shadow-lg shadow-copper-900/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Loader2 v-if="authStore.loading" class="w-5 h-5 animate-spin mr-2" />
            <span v-else>Sign In</span>
          </button>

          <button
            type="button"
            @click="handleGuestLogin"
            :disabled="authStore.loading"
            class="w-full flex items-center justify-center py-3 px-4 bg-charcoal-800 hover:bg-charcoal-700 text-grey-300 font-medium rounded-lg border border-charcoal-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue as Guest
          </button>
        </div>
      </form>

      <div class="text-center text-sm text-grey-400">
        Don't have an account?
        <router-link to="/auth/register" class="text-copper-500 hover:text-copper-400 font-medium">
          Sign Up
        </router-link>
      </div>
    </div>
  </AuthLayout>
</template>
