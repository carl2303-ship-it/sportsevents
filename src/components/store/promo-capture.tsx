'use client'

import { useEffect, useState } from 'react'
import {
  clearStoredPromoCode,
  normalizeStorePromoCode,
  readStoredPromoCode,
  writeStoredPromoCode,
} from '@/lib/boost-store/promo'
import { useDictionary } from '@/i18n/use-locale'

/**
 * Captures `?promo=CODE` on any store page, persists it for checkout,
 * and shows a compact banner while a code is active.
 */
export function StorePromoCapture() {
  const { t } = useDictionary()
  const s = t.store
  const [code, setCode] = useState<string | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const fromUrl = normalizeStorePromoCode(params.get('promo'))
    if (fromUrl) {
      writeStoredPromoCode(fromUrl)
      setCode(fromUrl)
      // Clean the query param without reload (keep other params like success=)
      params.delete('promo')
      const qs = params.toString()
      const next = qs
        ? `${window.location.pathname}?${qs}${window.location.hash}`
        : `${window.location.pathname}${window.location.hash}`
      window.history.replaceState({}, '', next)
      return
    }
    setCode(readStoredPromoCode())
  }, [])

  if (!code) return null

  return (
    <div
      role="status"
      className="border-b border-p1-red/25 bg-p1-red/10 px-4 py-2.5 text-center text-sm text-p1-ink"
    >
      <span className="font-semibold text-p1-red">{s.promoApplied}</span>
      <span className="mx-1.5 text-p1-ink/40">·</span>
      <code className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-xs font-bold tracking-wide text-p1-ink">
        {code}
      </code>
      <span className="mx-1.5 text-p1-ink/50">—</span>
      <span className="text-p1-ink/70">{s.promoDiscountHint}</span>
      <button
        type="button"
        onClick={() => {
          clearStoredPromoCode()
          setCode(null)
        }}
        className="ml-3 text-xs font-semibold text-p1-ink/45 underline-offset-2 hover:text-p1-ink hover:underline"
      >
        {s.promoClear}
      </button>
    </div>
  )
}
