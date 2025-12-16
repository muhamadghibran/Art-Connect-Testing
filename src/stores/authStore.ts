// src/stores/authStore.ts
import { defineStore } from 'pinia'
import { auth } from '@/services/firebase/config'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  type User as FirebaseUser,
} from 'firebase/auth'

interface UserProfile {
  id: string
  name: string
  email: string
  avatarUrl?: string
}

interface AuthState {
  user: UserProfile | null
  isAuthenticated: boolean
  loading: boolean
  error: string | null
  isReady: boolean // Flag untuk menandakan Auth Check selesai
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
    isReady: false,
  }),

  actions: {
    // Inisialisasi Listener Auth (Dipanggil di main.ts)
    initAuth() {
      return new Promise<void>((resolve) => {
        onAuthStateChanged(auth, (firebaseUser) => {
          if (firebaseUser) {
            this.setUser(firebaseUser)
          } else {
            this.user = null
            this.isAuthenticated = false
          }
          this.isReady = true
          resolve()
        })
      })
    },

    setUser(firebaseUser: FirebaseUser) {
      this.user = {
        id: firebaseUser.uid,
        name: firebaseUser.displayName || 'Artist',
        email: firebaseUser.email || '',
        avatarUrl:
          firebaseUser.photoURL ||
          `https://ui-avatars.com/api/?name=${firebaseUser.displayName}&background=d97706&color=fff`,
      }
      this.isAuthenticated = true
    },

    async login(email: string, password: string): Promise<boolean> {
      this.loading = true
      this.error = null
      try {
        const result = await signInWithEmailAndPassword(auth, email, password)
        this.setUser(result.user)
        return true
      } catch (err: unknown) {
        this.error = this.mapAuthErrorCode((err as { code: string }).code)
        return false
      } finally {
        this.loading = false
      }
    },

    async loginAsGuest(): Promise<boolean> {
      this.loading = true
      this.error = null
      try {
        // Mock User Guest
        this.user = {
          id: 'guest',
          name: 'Guest Artist',
          email: 'guest@artconnect.local',
          avatarUrl: 'https://ui-avatars.com/api/?name=Guest+Artist&background=333&color=fff',
        }
        this.isAuthenticated = true
        return true
      } catch (err: unknown) {
        console.error('Guest login failed:', err)
        return false
      } finally {
        this.loading = false
      }
    },

    async register(name: string, email: string, password: string): Promise<boolean> {
      this.loading = true
      this.error = null
      try {
        const result = await createUserWithEmailAndPassword(auth, email, password)
        // Update Display Name
        await updateProfile(result.user, { displayName: name })
        this.setUser(result.user)
        return true
      } catch (err: unknown) {
        this.error = this.mapAuthErrorCode((err as { code: string }).code)
        return false
      } finally {
        this.loading = false
      }
    },

    async logout() {
      await signOut(auth)
      this.user = null
      this.isAuthenticated = false
    },

    // Helper Translate Error Firebase ke Bahasa Manusia
    mapAuthErrorCode(code: string): string {
      switch (code) {
        case 'auth/invalid-email':
          return 'Format email tidak valid.'
        case 'auth/user-disabled':
          return 'Akun ini telah dinonaktifkan.'
        case 'auth/user-not-found':
          return 'Email tidak terdaftar.'
        case 'auth/wrong-password':
          return 'Password salah.'
        case 'auth/email-already-in-use':
          return 'Email sudah digunakan.'
        case 'auth/weak-password':
          return 'Password terlalu lemah (min 6 karakter).'
        default:
          return 'Terjadi kesalahan autentikasi.'
      }
    },
  },
})
