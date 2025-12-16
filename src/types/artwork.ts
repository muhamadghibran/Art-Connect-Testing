// src/types/artwork.ts
export type ArtworkStatus = 'concept' | 'wip' | 'completed' | 'sold' | 'exhibition'

export interface ArtworkImage {
  url: string
  isPrimary: boolean
  caption?: string
  file?: File // Optional untuk handling file asli saat upload
}

export interface Artwork {
  id: string
  title: string
  description: string
  medium: string
  yearCreated: number
  dimensions: {
    height: number
    width: number
    unit: 'cm' | 'inch'
  }
  price: number
  currency: string
  status: ArtworkStatus
  images: ArtworkImage[]
  tags: string[]
  createdAt: string // ISO String
}
