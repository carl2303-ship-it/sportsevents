'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { StoreFooter, StoreHeader } from '@/components/store/store-chrome'
import { AddToCartButton } from '@/components/store/add-to-cart-button'
import { ProductGallery } from '@/components/store/product-gallery'
import { StoreCartLink } from '@/components/store/store-cart-link'
import { TourPlansCheckout } from '@/components/store/tour-plans-checkout'
import { StoreProductExtras } from '@/components/store/store-product-extras'
import {
  catalogFilterHref,
  StoreFiltersLayout,
  type StoreFilterCopy,
  type StoreFilterState,
} from '@/components/store/store-filters'
import { resolveProductLearnMore } from '@/lib/boost-store/landing-urls'
import { localizeStoreProduct } from '@/lib/boost-store/localize'
import { formatEuro } from '@/lib/boost-store/products'
import { getTourLandingCopy } from '@/lib/boost-store/tour-landing-i18n'
import { isTourStoreProduct } from '@/lib/boost-store/tour-product'
import {
  productColors,
  productFeatures,
  productImageList,
  productSizes,
  productVariantSku,
  type BoostBrand,
  type BoostCategory,
  type BoostProduct,
} from '@/lib/boost-store/types'
import { numberLocaleFor } from '@/i18n/config'
import { useDictionary } from '@/i18n/use-locale'
import { useStoreHref } from '@/lib/boost-store/use-store-path'

function youtubeId(url: string): string | null {
  const m = url.match(
    /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  )
  return m && m[2].length === 11 ? m[2] : null
}

/**
 * Quill (admin) often paints headings/strong with white / near-white for dark
 * editors. On the light PDP those styles are invisible — strip light colors
 * and any bare `color:white` from inline styles.
 */
function sanitizeStoreProseHtml(html: string): string {
  if (!html) return html
  return html.replace(
    /\s*style=(["'])([^"']*)\1/gi,
    (_full, quote: string, style: string) => {
      const cleaned = style
        .split(';')
        .map((part) => part.trim())
        .filter(Boolean)
        .filter((decl) => {
          const m = decl.match(/^color\s*:\s*(.+)$/i)
          if (!m) return true
          const value = m[1].trim().toLowerCase().replace(/\s+/g, '')
          if (
            value === '#fff' ||
            value === '#ffffff' ||
            value === '#f8fafc' ||
            value === '#f8f8f8' ||
            value === '#fafafa' ||
            value === 'white' ||
            value === 'transparent' ||
            value === 'inherit' ||
            value.startsWith('var(--app-white') ||
            value.startsWith('hsl(0,0%,100') ||
            value.startsWith('hsl(0 0% 100')
          ) {
            return false
          }
          const rgb = value.match(
            /^rgba?\((\d+),(\d+),(\d+)(?:,([\d.]+))?\)$/
          )
          if (rgb) {
            const [r, g, b] = rgb.slice(1, 4).map(Number)
            const a = rgb[4] != null ? Number(rgb[4]) : 1
            // Near-white or fully transparent → drop (PDP forces #0F172A via CSS)
            if (a < 0.15) return false
            if (r >= 230 && g >= 230 && b >= 230) return false
          }
          return true
        })
        .join('; ')
      return cleaned ? ` style=${quote}${cleaned}${quote}` : ''
    }
  )
}

export function StoreProductClient({
  raw,
  related = [],
  categories,
  brands,
  ssrStoreHost = false,
}: {
  raw: BoostProduct
  related?: BoostProduct[]
  categories: BoostCategory[]
  brands: BoostBrand[]
  /** From `isStoreHostRequest()` — SSR public paths on store.padel1.app. */
  ssrStoreHost?: boolean
}) {
  const { locale, t } = useDictionary()
  const s = t.store
  const storeHomeHref = useStoreHref('/store', locale, { ssrStoreHost })
  const product = useMemo(() => localizeStoreProduct(raw, locale), [raw, locale])
  const learnMore = useMemo(
    () => resolveProductLearnMore(product, locale),
    [product, locale]
  )
  const learnMoreStoreHref = useStoreHref(
    learnMore && !learnMore.external ? learnMore.href : '/store',
    locale,
    { ssrStoreHost }
  )
  const learnMoreHref = learnMore
    ? learnMore.external
      ? learnMore.href
      : learnMoreStoreHref
    : null
  const numberLocale = numberLocaleFor(locale)
  const images = productImageList(product)
  const features = productFeatures(product)
  const colors = productColors(product)
  const sizes = productSizes(product)
  // Auto-pick when hub only stored one option; otherwise require a click.
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  useEffect(() => {
    const nextColors = productColors(product)
    const nextSizes = productSizes(product)
    setSelectedColor(nextColors.length === 1 ? nextColors[0].name : null)
    setSelectedSize(nextSizes.length === 1 ? nextSizes[0] : null)
  }, [product])
  const needsColor = colors.length > 0 && !selectedColor
  const needsSize = sizes.length > 0 && !selectedSize
  const variantIncomplete = needsColor || needsSize
  const activeSku = productVariantSku(
    product.id,
    selectedColor,
    selectedSize
  )
  const descriptionHtml = sanitizeStoreProseHtml(
    product.description || product.short_description || ''
  )
  const yt = product.video_url ? youtubeId(product.video_url) : null
  const isTour = isTourStoreProduct(product.id)
  const tourCopy = isTour ? getTourLandingCopy(locale) : null
  const showLearnMore = Boolean(learnMoreHref)

  const filterCopy: StoreFilterCopy = {
    filterAll: s.filterAll,
    filtersTitle: s.filtersTitle,
    categoriesTitle: s.categoriesTitle,
    brandsTitle: s.brandsTitle,
    priceTitle: s.priceTitle,
    allProducts: s.allProducts,
    allBrands: s.allBrands,
    priceAll: s.priceAll,
    price0to20: s.price0to20,
    price20to40: s.price20to40,
    price40plus: s.price40plus,
  }

  const filterValue: StoreFilterState = {
    category: product.category?.slug || 'all',
    brand: product.brand?.slug || 'all',
    priceRange: 'all',
  }

  return (
    <div className="min-h-screen bg-p1-bg text-p1-ink">
      <StoreHeader />
      <main className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-14">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={storeHomeHref}
            className="text-sm text-p1-ink/55 hover:text-p1-red"
          >
            ← {s.backToStore}
          </Link>
          <StoreCartLink locale={locale} label={s.cart} />
        </div>

        <StoreFiltersLayout
          categories={categories}
          brands={brands}
          copy={filterCopy}
          value={filterValue}
          hrefFor={(next) => catalogFilterHref(storeHomeHref, next)}
        >
          <div className="space-y-14">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <ProductGallery images={images} alt={product.name} />

            <div className="space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-p1-red-deep">
                  {product.category?.name || s.eyebrow}
                </p>
                <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold text-p1-ink md:text-4xl">
                  {product.name}
                </h1>
                {product.brand?.name ? (
                  <p className="mt-2 text-sm text-p1-ink/45">
                    {product.brand.name}
                  </p>
                ) : null}
              </div>

              {!isTour ? (
                <div className="flex items-baseline gap-3">
                  {product.compare_at_price &&
                  Number(product.compare_at_price) > Number(product.price) ? (
                    <span className="text-lg text-p1-ink/35 line-through">
                      {formatEuro(
                        Number(product.compare_at_price),
                        numberLocale
                      )}
                    </span>
                  ) : null}
                  <span className="text-3xl font-extrabold text-p1-red">
                    {formatEuro(Number(product.price), numberLocale)}
                  </span>
                </div>
              ) : tourCopy ? (
                <p className="text-sm font-semibold text-p1-red">
                  {tourCopy.heroBadge}
                </p>
              ) : null}

              {!isTour && !product.is_digital && product.stock === 0 ? (
                <p className="font-semibold text-red-400">{s.soldOut}</p>
              ) : !isTour &&
                !product.is_digital &&
                product.stock > 0 &&
                product.stock <= 5 ? (
                <p className="text-sm font-semibold text-p1-red-deep">
                  {s.onlyLeft.replace('{n}', String(product.stock))}
                </p>
              ) : !isTour && !product.is_digital ? (
                <p className="text-sm font-semibold text-emerald-400">
                  {s.inStock}
                </p>
              ) : null}

              {colors.length > 0 ? (
                <div>
                  <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-p1-ink/55">
                    {s.colorsTitle}
                  </h2>
                  <div
                    className="flex flex-wrap gap-2"
                    role="group"
                    aria-label={s.colorsTitle}
                  >
                    {colors.map((c) => {
                      const active = selectedColor === c.name
                      return (
                        <button
                          key={`${c.name}-${c.hex}`}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedColor(c.name)}
                          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition ${
                            active
                              ? 'border-p1-red bg-p1-red/10 font-semibold text-p1-ink ring-2 ring-p1-red/30'
                              : 'border-slate-200 bg-white text-p1-ink/80 hover:border-p1-red/40'
                          }`}
                        >
                          <span
                            className="h-5 w-5 shrink-0 rounded-full border border-slate-300"
                            style={{ backgroundColor: c.hex || '#000000' }}
                            title={c.hex}
                            aria-hidden
                          />
                          <span>{c.name}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ) : null}

              {sizes.length > 0 ? (
                <div>
                  <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-p1-ink/55">
                    {s.sizesTitle}
                  </h2>
                  <div
                    className="flex flex-wrap gap-2"
                    role="group"
                    aria-label={s.sizesTitle}
                  >
                    {sizes.map((size) => {
                      const active = selectedSize === size
                      return (
                        <button
                          key={size}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedSize(size)}
                          className={`rounded-lg border px-3 py-1.5 text-sm transition ${
                            active
                              ? 'border-p1-red bg-p1-red font-semibold text-white'
                              : 'border-slate-200 bg-white text-p1-ink/80 hover:border-p1-red/40'
                          }`}
                        >
                          {size}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ) : null}

              {!isTour && (colors.length > 0 || sizes.length > 0) ? (
                <p className="text-xs text-p1-ink/45">
                  {s.skuLabel}:{' '}
                  <span className="font-mono text-p1-ink/70">{activeSku}</span>
                  {' · '}
                  {formatEuro(Number(product.price), numberLocale)}
                </p>
              ) : null}

              {/* Purchase controls above long Quill copy so variants + cart stay in view. */}
              {isTour && tourCopy ? (
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#precos"
                    className="inline-flex rounded-xl bg-p1-red px-6 py-3 text-sm font-bold text-white hover:bg-p1-red-deep"
                  >
                    {tourCopy.ctaPlans}
                  </a>
                  {showLearnMore && learnMoreHref && learnMore ? (
                    <Link
                      href={learnMoreHref}
                      {...(learnMore.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="inline-flex rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-p1-ink hover:border-p1-red/40"
                    >
                      {s.learnMore}
                    </Link>
                  ) : null}
                </div>
              ) : showLearnMore && learnMoreHref && learnMore ? (
                <Link
                  href={learnMoreHref}
                  {...(learnMore.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="inline-flex rounded-xl bg-p1-red px-6 py-3 text-sm font-bold text-white hover:bg-p1-red-deep"
                >
                  {s.learnMore}
                </Link>
              ) : product.stock === 0 && !product.is_digital ? null : (
                <AddToCartButton
                  product={product}
                  label={s.addToCart}
                  addedLabel={s.added}
                  quantityLabel={s.quantity}
                  decreaseLabel={s.decreaseQty}
                  increaseLabel={s.increaseQty}
                  color={selectedColor}
                  size={selectedSize}
                  disabled={variantIncomplete}
                  requireVariantHint={
                    needsColor && needsSize
                      ? s.selectColorAndSize
                      : needsColor
                        ? s.selectColor
                        : needsSize
                          ? s.selectSize
                          : undefined
                  }
                />
              )}

              <p className="text-xs text-p1-ink/40">{s.legalNote}</p>

              {features.length > 0 ? (
                <div>
                  <h2 className="mb-3 text-lg font-bold text-p1-ink">
                    {s.featuresTitle}
                  </h2>
                  <ul className="space-y-2">
                    {features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-sm text-p1-ink/75"
                      >
                        <span className="mt-0.5 text-p1-red">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {descriptionHtml ? (
                <div
                  className="store-prose text-sm leading-relaxed text-p1-ink/75 md:text-base"
                  dangerouslySetInnerHTML={{ __html: descriptionHtml }}
                />
              ) : null}

              {yt ? (
                <div className="overflow-hidden rounded-2xl border border-slate-200 aspect-video">
                  <iframe
                    title={product.name}
                    src={`https://www.youtube.com/embed/${yt}`}
                    className="h-full w-full"
                    allowFullScreen
                  />
                </div>
              ) : null}
            </div>
          </div>

          {isTour ? <TourPlansCheckout /> : null}

          {!isTour ? (
            <StoreProductExtras
              product={product}
              related={related}
              locale={locale}
              ssrStoreHost={ssrStoreHost}
              copy={{
                reviewsTitle: s.reviewsTitle,
                reviewsEmpty: s.reviewsEmpty,
                reviewsSoon: s.reviewsSoon,
                specsTitle: s.specsTitle,
                specsBrand: s.specsBrand,
                specsCategory: s.specsCategory,
                specsType: s.specsType,
                specsTypeDigital: s.specsTypeDigital,
                specsTypePhysical: s.specsTypePhysical,
                specsColors: s.specsColors,
                specsSizes: s.specsSizes,
                specsFeatures: s.specsFeatures,
                instructionsTitle: s.instructionsTitle,
                instructionsDigital: s.instructionsDigital,
                instructionsPhysical: s.instructionsPhysical,
                instructionsEmpty: s.instructionsEmpty,
                complementaryTitle: s.complementaryTitle,
                complementaryEmpty: s.complementaryEmpty,
                deliveryTitle: s.deliveryTitle,
                deliveryDigital: s.deliveryDigital,
                deliveryPickup: s.deliveryPickup,
                deliveryPt: s.deliveryPt,
                deliveryEs: s.deliveryEs,
                deliveryEu: s.deliveryEu,
                deliveryNote: s.deliveryNote,
                learnMore: s.learnMore,
              }}
            />
          ) : null}
          </div>
        </StoreFiltersLayout>
      </main>
      <StoreFooter />
    </div>
  )
}
