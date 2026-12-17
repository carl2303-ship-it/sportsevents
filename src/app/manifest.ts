import type { MetadataRoute } from 'next'
import { PADEL1_ICON_VERSION } from '@/lib/boost-store/store-host'
import { isStoreHostRequest } from '@/lib/boost-store/store-host-server'

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const isStore = await isStoreHostRequest()

  if (isStore) {
    const iconV = PADEL1_ICON_VERSION
    return {
      name: 'Padel1 Store',
      short_name: 'Padel1 Store',
      description:
        'Padel1 Store — Official Gear & Nutrition for Padel1 Players',
      start_url: '/',
      scope: '/',
      display: 'standalone',
      orientation: 'portrait-primary',
      background_color: '#ffffff',
      theme_color: '#dc2626',
      categories: ['sports', 'shopping'],
      icons: [
        {
          src: `/brand/padel1/icon-192.png?v=${iconV}`,
          sizes: '192x192',
          type: 'image/png',
          purpose: 'any',
        },
        {
          src: `/brand/padel1/icon-512.png?v=${iconV}`,
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any',
        },
        {
          src: `/brand/padel1/icon-512.png?v=${iconV}`,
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
        src: '/brand/icon-192.png?v=20261217newlogo',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/brand/icon-512.png?v=20261217newlogo',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/brand/icon-512.png?v=20261217newlogo',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
}
