import type { MetadataRoute } from 'next'
import { isStoreHostRequest } from '@/lib/boost-store/store-host-server'

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const isStore = await isStoreHostRequest()

  if (isStore) {
    return {
      name: 'Padel1 Store',
      short_name: 'Padel1 Store',
      description:
        'Padel1 Store — Official Gear & Nutrition for Padel1 Players',
      start_url: '/',
      scope: '/',
      display: 'standalone',
      orientation: 'portrait-primary',
      background_color: '#0f172a',
      theme_color: '#0f172a',
      categories: ['sports', 'shopping'],
      icons: [
        {
          src: '/brand/icon-192.png?v=20261105carlos',
          sizes: '192x192',
          type: 'image/png',
          purpose: 'any',
        },
        {
          src: '/brand/icon-512.png?v=20261105carlos',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any',
        },
        {
          src: '/brand/icon-512.png?v=20261105carlos',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'maskable',
        },
      ],
    }
  }

  return {
    name: 'SportsEvents.app',
    short_name: 'SportsEvents',
    description:
      'Iberian padel tourism and training camps — Algarve, Barcelona and Marbella.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait-primary',
    background_color: '#0f172a',
    theme_color: '#0f172a',
    categories: ['sports', 'travel', 'business'],
    icons: [
      {
        src: '/brand/icon-192.png?v=20261105carlos',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/brand/icon-512.png?v=20261105carlos',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/brand/icon-512.png?v=20261105carlos',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
}
