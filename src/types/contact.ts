export type ContactType = 'collector' | 'gallery' | 'curator' | 'museum' | 'artist' | 'other'

export interface Contact {
  id: string
  name: string
  type: ContactType
  email: string
  phone: string
  company?: string // Nama Galeri atau Institusi
  location: string
  avatarUrl?: string // Optional, jika tidak ada pakai inisial
  tags: string[]
  lastInteraction: string // ISO Date
  notes?: string
}
