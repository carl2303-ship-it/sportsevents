'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { AddToCartButton } from '@/components/store/add-to-cart-button'
import {
  catalogFilterHref,
  parseCatalogFilterParams,
  StoreFiltersLayout,
  type StoreFilterCopy,
  type StoreFilterState,
} from '@/components/store/store-filters'
import { resolveProductLanding } from '@/lib/boost-store/landing-urls'
import { formatEuro } from '@/lib/boost-store/products'
import {
  productHasVariants,
  stripHtml,
  type BoostBrand,
  type BoostCategory,
  type BoostProduct,
} from '@/lib/boost-store/types'
import { type Locale } from '@/i18n/config'
import { useStoreHref } from '@/lib/boost-store/use-store-path'

type CatalogCopy = StoreFilterCopy & {
  featured: string
  digital: string
  soldOut: string
  inStock: string
  addToCart: string
  added: string
  learnMore: string
  empty: string
  onlyLeft: string
  categoryTitle: string
  categoryDescription: string
  quantity: string
  decreaseQty: string
  increaseQty: string
  chooseOptions: string
}

export function ProductCatalog({
  products,
  categories,
  brands,
  locale,
  numberLocale,
  copy,
  ssrStoreHost = false,
}: {
  products: BoostProduct[]
  categories: BoostCategory[]
  brands: BoostBrand[]
  locale: Locale
  numberLocale: string
  copy: CatalogCopy
  /** From `isStoreHostRequest()` — SSR-correct public paths on store host. */
  ssrStoreHost?: boolean
}) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const storeHomeHref = useStoreHref('/store', locale, { ssrStoreHost })
  const initial = parseCatalogFilterParams(searchParams)
  const [filters, setFilters] = useState<StoreFilterState>(initial)

  // Keep in sync when arriving via product-page filter links (soft nav)
  // or browser back/forward on query-string filters.
  const urlKey = `${initial.category}|${initial.brand}|${initial.priceRange}`
  const [syncedKey, setSyncedKey] = useState(urlKey)
  if (urlKey !== syncedKey) {
    setSyncedKey(urlKey)
    setFilters(initial)
  }

  function onFiltersChange(next: StoreFilterState) {
    setFilters(next)
    // Sync chips/sidebar → public query on store host (`/` not `/store`)
    // and locale-prefixed homes (`/pt`, …). Drop #hash for App Router replace.
    const href = catalogFilterHref(storeHomeHref, next).split('#')[0]
    router.replace(href || '/', { scroll: false })
  }

  const { category, brand, priceRange } = filters

  const filtered = useMemo(() => {
    let list = products
    if (category !== 'all') {
      const cat = categories.find((c) => c.slug === category)
      if (cat) list = list.filter((p) => p.category_id === cat.id)
    }
    if (brand !== 'all') {
      const b = brands.find((x) => x.slug === brand)
      if (b) list = list.filter((p) => p.brand_id === b.id)
    }
    if (priceRange !== 'all') {
      list = list.filter((p) => {
        const price = Number(p.price)
        if (priceRange === '0-20') return price <= 20
        if (priceRange === '20-40') return price > 20 && price <= 40
        if (priceRange === '40+') return price > 40
        return true
      })
    }
    return list
  }, [products, categories, brands, category, brand, priceRange])

  const activeCategory =
    category === 'all'
      ? null
      : categories.find((c) => c.slug === category) || null

  const filterCopy: StoreFilterCopy = {
    filterAll: copy.filterAll,
    filtersTitle: copy.filtersTitle,
    categoriesTitle: copy.categoriesTitle,
    brandsTitle: copy.brandsTitle,
    priceTitle: copy.priceTitle,
    allProducts: copy.allProducts,
    allBrands: copy.allBrands,
    priceAll: copy.priceAll,
    price0to20: copy.price0to20,
    price20to40: copy.price20to40,
    price40plus: copy.price40plus,
  }

  return (
    <StoreFiltersLayout
      categories={categories}
      brands={brands}
      copy={filterCopy}
      value={filters}
      onChange={onFiltersChange}
    >
      <div className="space-y-6">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-p1-ink">
            {activeCategory?.name || copy.categoryTitle}
          </h2>
          <p className="mt-1 text-sm text-p1-ink/50">
            {activeCategory?.description || copy.categoryDescription}
          </p>
        </div>

        {filtered.length === 0 ? (
          <p className="py-16 text-center text-sm text-p1-ink/50">
            {copy.empty}
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product) => (
              <CatalogProductCard
                key={product.id}
                product={product}
                locale={locale}
                numberLocale={numberLocale}
                copy={copy}
                ssrStoreHost={ssrStoreHost}
              />
            ))}
          </div>
        )}
      </div>
    </StoreFiltersLayout>
  )
}

function CatalogProductCard({
  product,
  locale,
  numberLocale,
  copy,
  ssrStoreHost = false,
}: {
  product: BoostProduct
  locale: Locale
  numberLocale: string
  copy: CatalogCopy
  ssrStoreHost?: boolean
}) {
  const landing = resolveProductLanding(product, locale)
  // Always pass unlocalized `/store/{id}` — useStoreHref localizes + strips on
  // store host. (resolveProductLanding may already include `/pt` prefix.)
  const storeHref = useStoreHref(`/store/${product.id}`, locale, {
    ssrStoreHost,
  })
  const href = landing.external ? landing.href : storeHref
  const linkProps = landing.external
    ? { target: '_blank' as const, rel: 'noopener noreferrer' }
    : {}
  const blurb = stripHtml(
    product.short_description || product.description || ''
  )

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-p1-red/35">
      <Link href={href} {...linkProps} className="block">
        <div className="relative aspect-[4/5] bg-p1-bg">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className="object-cover object-center opacity-90 transition group-hover:opacity-100"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-p1-red/12 via-p1-bg to-p1-red-deep/8" />
          )}
          {product.compare_at_price &&
          Number(product.compare_at_price) > Number(product.price) ? (
            <span className="absolute right-3 top-3 rounded-full bg-p1-red-deep px-2.5 py-1 text-[10px] font-bold text-white">
              -
              {Math.round(
                (1 -
                  Number(product.price) / Number(product.compare_at_price)) *
                  100
              )}
              %
            </span>
          ) : null}
          {product.is_featured ? (
            <span className="absolute left-3 top-3 rounded-full bg-p1-red px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
              {copy.featured}
            </span>
          ) : null}
          {product.is_digital ? (
            <span className="absolute bottom-3 left-3 rounded-full bg-p1-red-deep px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
              {copy.digital}
            </span>
          ) : null}
        </div>
      </Link>
      <div className="space-y-3 p-5">
        <p className="text-xs uppercase tracking-wider text-p1-ink/40">
          {product.category?.name || '—'}
        </p>
        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-p1-ink">
          <Link href={href} {...linkProps}>
            {product.name}
          </Link>
        </h3>
        {blurb ? (
          <p className="line-clamp-2 text-sm text-p1-ink/55">{blurb}</p>
        ) : null}
        <div className="space-y-3 pt-1">
          <div>
            {product.compare_at_price ? (
              <p className="text-xs text-p1-ink/35 line-through">
                {formatEuro(Number(product.compare_at_price), numberLocale)}
              </p>
            ) : null}
            <p className="text-xl font-extrabold text-p1-red">
              {formatEuro(Number(product.price), numberLocale)}
            </p>
          </div>
          {landing.learnMore ? (
            <Link
              href={href}
              {...linkProps}
              className="inline-flex rounded-xl border border-p1-red/40 px-4 py-2.5 text-sm font-bold text-p1-red hover:bg-p1-red/10"
            >
              {copy.learnMore}
            </Link>
          ) : productHasVariants(product) ? (
            <Link
              href={href}
              {...linkProps}
              className="inline-flex rounded-xl border border-p1-red/40 px-4 py-2.5 text-sm font-bold text-p1-red hover:bg-p1-red/10"
            >
              {copy.chooseOptions}
            </Link>
          ) : (
            <AddToCartButton
              product={product}
              label={copy.addToCart}
              addedLabel={copy.added}
              quantityLabel={copy.quantity}
              decreaseLabel={copy.decreaseQty}
              increaseLabel={copy.increaseQty}
              compact
            />
          )}
        </div>
        {!product.is_digital && product.stock === 0 ? (
          <p className="text-sm font-semibold text-red-400">{copy.soldOut}</p>
        ) : null}
        {!product.is_digital && product.stock > 0 && product.stock <= 5 ? (
          <p className="text-sm text-p1-red-deep">
            {copy.onlyLeft.replace('{n}', String(product.stock))}
          </p>
        ) : null}
        {!product.is_digital && product.stock > 5 ? (
          <p className="text-sm font-semibold text-emerald-400">
            {copy.inStock}
          </p>
        ) : null}
      </div>
    </article>
  )
}
