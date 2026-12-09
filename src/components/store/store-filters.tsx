'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import type { BoostBrand, BoostCategory } from '@/lib/boost-store/types'

export type StoreFilterCopy = {
  filterAll: string
  filtersTitle: string
  categoriesTitle: string
  brandsTitle: string
  priceTitle: string
  allProducts: string
  allBrands: string
  priceAll: string
  price0to20: string
  price20to40: string
  price40plus: string
}

export type StoreFilterState = {
  category: string
  brand: string
  priceRange: string
}

export const EMPTY_STORE_FILTERS: StoreFilterState = {
  category: 'all',
  brand: 'all',
  priceRange: 'all',
}

/** Build catalog query (`?category=&brand=&price=#catalog`). */
export function catalogFilterHref(
  storeHomeHref: string,
  next: StoreFilterState
): string {
  const params = new URLSearchParams()
  if (next.category && next.category !== 'all') {
    params.set('category', next.category)
  }
  if (next.brand && next.brand !== 'all') {
    params.set('brand', next.brand)
  }
  if (next.priceRange && next.priceRange !== 'all') {
    // URLSearchParams encodes `+` as %2B — required: raw `+` means space in query strings.
    params.set('price', next.priceRange)
  }
  const q = params.toString()
  const base = storeHomeHref.split('#')[0].split('?')[0] || storeHomeHref
  return q ? `${base}?${q}#catalog` : `${base}#catalog`
}

/** `+` in query strings is a space; accept `40 `, `40+`, and `40%2B`. */
export function normalizeCatalogPriceParam(
  raw: string | null | undefined
): string {
  if (!raw) return 'all'
  const trimmed = raw.trim()
  if (!trimmed || trimmed === 'all') return 'all'
  if (trimmed === '40' || trimmed === '40+') return '40+'
  return trimmed
}

export function parseCatalogFilterParams(
  search: URLSearchParams | { get(name: string): string | null }
): StoreFilterState {
  return {
    category: search.get('category') || 'all',
    brand: search.get('brand') || 'all',
    priceRange: normalizeCatalogPriceParam(search.get('price')),
  }
}

type StoreFiltersProps = {
  categories: BoostCategory[]
  brands: BoostBrand[]
  copy: StoreFilterCopy
  value: StoreFilterState
  /** In-place filter (catalog). */
  onChange?: (next: StoreFilterState) => void
  /** Navigate mode (product page) — each control links to catalog. */
  hrefFor?: (next: StoreFilterState) => string
  /** When true, only render the sticky sidebar (chips already above). */
  sidebarOnly?: boolean
  /** When true, only render top chips + mobile selects. */
  chipsOnly?: boolean
}

function applyPatch(
  value: StoreFilterState,
  patch: Partial<StoreFilterState>
): StoreFilterState {
  return { ...value, ...patch }
}

/**
 * Shared catalog filters: category chips + brand/price sidebar (and mobile selects).
 * Catalog uses `onChange`; product pages use `hrefFor` to jump back to `#catalog`.
 */
export function StoreFilters({
  categories,
  brands,
  copy,
  value,
  onChange,
  hrefFor,
  sidebarOnly = false,
  chipsOnly = false,
}: StoreFiltersProps) {
  const { category, brand, priceRange } = value

  function control(
    patch: Partial<StoreFilterState>,
    label: string,
    active: boolean,
    variant: 'chip' | 'sidebar'
  ) {
    // Catalog (`onChange`): patch on top of current multi-dim state.
    // PDP (`hrefFor` only): start from cleared filters — do NOT carry the
    // product's category/brand into sibling dims (that produced empty grids
    // like `?category=nutricao&brand=4on` or `?category=4on&brand=padel1`).
    const next = hrefFor && !onChange
      ? applyPatch(EMPTY_STORE_FILTERS, patch)
      : applyPatch(value, patch)
    const className =
      variant === 'chip'
        ? `rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wide transition ${
            active
              ? 'bg-p1-red text-white'
              : 'border border-slate-200 bg-white text-p1-ink/70 hover:border-p1-red/40 hover:text-p1-ink'
          }`
        : `block w-full rounded-lg px-3 py-2 text-left transition ${
            active
              ? 'bg-p1-red font-semibold text-white'
              : 'text-p1-ink/70 hover:bg-p1-bg hover:text-p1-ink'
          }`

    if (hrefFor && !onChange) {
      return (
        <Link href={hrefFor(next)} className={className}>
          {label}
        </Link>
      )
    }
    return (
      <button
        type="button"
        onClick={() => onChange?.(next)}
        className={className}
      >
        {label}
      </button>
    )
  }

  const chips = (
    <div className="flex flex-wrap justify-center gap-2">
      {control({ category: 'all' }, copy.filterAll, category === 'all', 'chip')}
      {categories.map((c) => (
        <span key={c.id}>
          {control(
            { category: c.slug },
            c.shortName || c.name,
            category === c.slug,
            'chip'
          )}
        </span>
      ))}
    </div>
  )

  const mobileSelects = (
    <div className="flex flex-wrap gap-2 lg:hidden">
      {hrefFor && !onChange ? (
        <>
          <label className="sr-only" htmlFor="store-filter-brand">
            {copy.brandsTitle}
          </label>
          <select
            id="store-filter-brand"
            value={brand}
            onChange={(e) => {
              window.location.href = hrefFor(
                applyPatch(EMPTY_STORE_FILTERS, { brand: e.target.value })
              )
            }}
            className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-p1-ink"
          >
            <option value="all">{copy.allBrands}</option>
            {brands.map((b) => (
              <option key={b.id} value={b.slug}>
                {b.name}
              </option>
            ))}
          </select>
          <label className="sr-only" htmlFor="store-filter-price">
            {copy.priceTitle}
          </label>
          <select
            id="store-filter-price"
            value={priceRange}
            onChange={(e) => {
              window.location.href = hrefFor(
                applyPatch(EMPTY_STORE_FILTERS, {
                  priceRange: e.target.value,
                })
              )
            }}
            className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-p1-ink"
          >
            <option value="all">{copy.priceAll}</option>
            <option value="0-20">{copy.price0to20}</option>
            <option value="20-40">{copy.price20to40}</option>
            <option value="40+">{copy.price40plus}</option>
          </select>
        </>
      ) : (
        <>
          <select
            value={brand}
            onChange={(e) =>
              onChange?.(applyPatch(value, { brand: e.target.value }))
            }
            className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-p1-ink"
          >
            <option value="all">{copy.allBrands}</option>
            {brands.map((b) => (
              <option key={b.id} value={b.slug}>
                {b.name}
              </option>
            ))}
          </select>
          <select
            value={priceRange}
            onChange={(e) =>
              onChange?.(applyPatch(value, { priceRange: e.target.value }))
            }
            className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-p1-ink"
          >
            <option value="all">{copy.priceAll}</option>
            <option value="0-20">{copy.price0to20}</option>
            <option value="20-40">{copy.price20to40}</option>
            <option value="40+">{copy.price40plus}</option>
          </select>
        </>
      )}
    </div>
  )

  const sidebar = (
    <aside className="hidden w-64 shrink-0 lg:block">
      <div className="sticky top-24 space-y-6 rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-p1-ink">
          {copy.filtersTitle}
        </h3>

        <FilterGroup title={copy.categoriesTitle}>
          <li>
            {control(
              { category: 'all' },
              copy.allProducts,
              category === 'all',
              'sidebar'
            )}
          </li>
          {categories.map((c) => (
            <li key={c.id}>
              {control(
                { category: c.slug },
                c.name,
                category === c.slug,
                'sidebar'
              )}
            </li>
          ))}
        </FilterGroup>

        <FilterGroup title={copy.brandsTitle} bordered>
          <li>
            {control(
              { brand: 'all' },
              copy.allBrands,
              brand === 'all',
              'sidebar'
            )}
          </li>
          {brands.map((b) => (
            <li key={b.id}>
              {control(
                { brand: b.slug },
                b.name,
                brand === b.slug,
                'sidebar'
              )}
            </li>
          ))}
        </FilterGroup>

        <FilterGroup title={copy.priceTitle} bordered>
          <li>
            {control(
              { priceRange: 'all' },
              copy.priceAll,
              priceRange === 'all',
              'sidebar'
            )}
          </li>
          <li>
            {control(
              { priceRange: '0-20' },
              copy.price0to20,
              priceRange === '0-20',
              'sidebar'
            )}
          </li>
          <li>
            {control(
              { priceRange: '20-40' },
              copy.price20to40,
              priceRange === '20-40',
              'sidebar'
            )}
          </li>
          <li>
            {control(
              { priceRange: '40+' },
              copy.price40plus,
              priceRange === '40+',
              'sidebar'
            )}
          </li>
        </FilterGroup>
      </div>
    </aside>
  )

  if (chipsOnly) {
    return (
      <div className="space-y-4">
        {chips}
        {mobileSelects}
      </div>
    )
  }
  if (sidebarOnly) return sidebar

  return (
    <div className="space-y-8">
      {chips}
      <div className="flex gap-8">
        {sidebar}
        {/* Caller supplies main content as sibling when using split mode */}
      </div>
    </div>
  )
}

/** Layout helper: chips on top, sidebar + children. */
export function StoreFiltersLayout({
  categories,
  brands,
  copy,
  value,
  onChange,
  hrefFor,
  children,
}: StoreFiltersProps & { children: ReactNode }) {
  return (
    <div className="space-y-8">
      <StoreFilters
        categories={categories}
        brands={brands}
        copy={copy}
        value={value}
        onChange={onChange}
        hrefFor={hrefFor}
        chipsOnly
      />
      <div className="flex gap-8">
        <StoreFilters
          categories={categories}
          brands={brands}
          copy={copy}
          value={value}
          onChange={onChange}
          hrefFor={hrefFor}
          sidebarOnly
        />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  )
}

function FilterGroup({
  title,
  bordered,
  children,
}: {
  title: string
  bordered?: boolean
  children: ReactNode
}) {
  return (
    <div className={bordered ? 'border-t border-slate-200 pt-6' : ''}>
      <h4 className="mb-3 text-sm font-bold text-p1-ink/90">{title}</h4>
      <ul className="space-y-1 text-sm">{children}</ul>
    </div>
  )
}
