// src/services/firebase/config.ts
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

// GANTI DENGAN CONFIG DARI FIREBASE CONSOLE ANDA
const firebaseConfig = {
  apiKey: 'AIzaSy...', // Paste API Key Anda di sini
  authDomain: 'artconnect-app.firebaseapp.com',
  projectId: 'artconnect-app',
  storageBucket: 'artconnect-app.appspot.com',
  messagingSenderId: '123456789',
  appId: '1:123456789:web:abcdef...',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Export Services
export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)
