// src/services/mock/artworkService.ts
import type { Artwork } from '@/types/artwork'

const mockArtworks: Artwork[] = [
  {
    id: 'art-001',
    title: 'The Silent Void',
    description: 'Eksplorasi tentang kekosongan dalam ruang urban modern.',
    medium: 'Oil on Canvas',
    yearCreated: 2024,
    dimensions: { height: 120, width: 100, unit: 'cm' },
    price: 15000000,
    currency: 'IDR',
    status: 'completed',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1549887552-93f8efb4133f?q=80&w=800&auto=format&fit=crop',
        isPrimary: true,
      },
    ],
    tags: ['abstract', 'dark', 'urban'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'art-002',
    title: 'Golden Hour Reflections',
    description: 'Studi cahaya sore pada permukaan logam.',
    medium: 'Acrylic on Wood',
    yearCreated: 2024,
    dimensions: { height: 80, width: 80, unit: 'cm' },
    price: 8500000,
    currency: 'IDR',
    status: 'wip',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1579783902614-a3fb39279c0f?q=80&w=800&auto=format&fit=crop',
        isPrimary: true,
      },
    ],
    tags: ['impressionism', 'light'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'art-003',
    title: 'Neon Genesis',
    description: 'Karya digital yang dicetak di atas aluminium.',
    medium: 'Digital Print',
    yearCreated: 2023,
    dimensions: { height: 60, width: 90, unit: 'cm' },
    price: 4500000,
    currency: 'IDR',
    status: 'sold',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
        isPrimary: true,
      },
    ],
    tags: ['digital', 'cyberpunk'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'art-004',
    title: 'Raw Emotion Study #1',
    description: 'Sketsa awal menggunakan charcoal.',
    medium: 'Charcoal on Paper',
    yearCreated: 2025,
    dimensions: { height: 40, width: 30, unit: 'cm' },
    price: 0,
    currency: 'IDR',
    status: 'concept',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop',
        isPrimary: true,
      },
    ],
    tags: ['sketch', 'study'],
    createdAt: new Date().toISOString(),
  },
]

export const artworkService = {
  async getArtworks(): Promise<Artwork[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockArtworks), 500)
    })
  },
}
