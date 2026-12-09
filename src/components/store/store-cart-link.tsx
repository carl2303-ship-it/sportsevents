'use client'

import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { useStoreCart } from '@/components/store/cart-context'
import { useStoreHref } from '@/lib/boost-store/use-store-path'
import type { Locale } from '@/i18n/config'

export function StoreCartLink({
  locale,
  label,
}: {
  locale: Locale
  label: string
}) {
  const { count, ready } = useStoreCart()
  const checkoutHref = useStoreHref('/store/checkout', locale)

  return (
    <Link
      href={checkoutHref}
      className="relative inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-p1-ink/80 transition hover:border-p1-red/40 hover:text-p1-red"
      aria-label={label}
    >
      <ShoppingBag className="h-4 w-4" />
      <span className="hidden sm:inline">{label}</span>
      {ready && count > 0 ? (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-p1-red-deep px-1 text-[10px] font-bold text-white">
          {count}
        </span>
      ) : null}
    </Link>
  )
}
