// src/services/mock/contactService.ts
import type { Contact } from '@/types/contact'

const mockContacts: Contact[] = [
  {
    id: 'c-001',
    name: 'Alexandra Hamilton',
    type: 'collector',
    email: 'alex.hamilton@mail.com',
    phone: '+62 812-3456-7890',
    company: 'Private Collection',
    location: 'Jakarta Selatan',
    tags: ['vip', 'contemporary', 'big-spender'],
    lastInteraction: '2024-01-15T10:00:00Z',
    notes: 'Tertarik dengan karya abstrak skala besar.',
  },
  {
    id: 'c-002',
    name: 'National Gallery Indonesia',
    type: 'museum',
    email: 'curator@galnas.go.id',
    phone: '+62 21-3451-2345',
    company: 'Galeri Nasional',
    location: 'Jakarta Pusat',
    tags: ['institution', 'government'],
    lastInteraction: '2023-12-20T14:30:00Z',
  },
  {
    id: 'c-003',
    name: 'Sarah Jenkins',
    type: 'curator',
    email: 'sarah.j@artspace.sg',
    phone: '+65 9123 4567',
    company: 'ArtSpace Singapore',
    location: 'Singapore',
    tags: ['international', 'exhibition'],
    lastInteraction: '2024-02-01T09:00:00Z',
    avatarUrl: 'https://ui-avatars.com/api/?name=Sarah+Jenkins&background=random',
  },
  {
    id: 'c-004',
    name: 'Edwin Nugroho',
    type: 'gallery',
    email: 'edwin@nugrohoart.com',
    phone: '+62 818-9999-0000',
    company: 'Nugroho Art House',
    location: 'Yogyakarta',
    tags: ['gallery-owner', 'partner'],
    lastInteraction: '2024-01-28T16:45:00Z',
  },
]

export const contactService = {
  async getContacts(): Promise<Contact[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockContacts), 600)
    })
  },
}
