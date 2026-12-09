'use client'

import { useEffect, useState } from 'react'
import { storePath, STORE_HOST } from '@/lib/boost-store/store-host'
import type { Locale } from '@/i18n/config'

/**
 * Store href that omits `/store` when the browser is on store.padel1.app.
 * Pass `ssrStoreHost` from `isStoreHostRequest()` so SSR HTML already uses
 * public paths (`/{id}`); without it, first paint keeps internal `/store…`
 * until mount (proxy rewrites those; it does not 301 — HUB-91).
 */
export function useStoreHref(
  internalOrSuffix: string,
  locale: Locale,
  opts?: { ssrStoreHost?: boolean }
): string {
  const [host, setHost] = useState<string | undefined>(() =>
    opts?.ssrStoreHost ? STORE_HOST : undefined
  )
  useEffect(() => {
    setHost(window.location.hostname)
  }, [])
  return storePath(internalOrSuffix, {
    locale,
    host: host === STORE_HOST ? STORE_HOST : undefined,
  })
}

export function useIsStoreHost(): boolean {
  const [isStore, setIsStore] = useState(false)
  useEffect(() => {
    setIsStore(window.location.hostname === STORE_HOST)
  }, [])
  return isStore
}
