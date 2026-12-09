'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Star } from 'lucide-react'
import {
  deliveryEstimateForProduct,
  type DeliveryEstimateCopy,
} from '@/lib/boost-store/delivery-estimate'
import { formatEuro } from '@/lib/boost-store/products'
import { useStoreHref } from '@/lib/boost-store/use-store-path'
import {
  productColors,
  productFeatures,
  productImageList,
  productSizes,
  stripHtml,
  type BoostProduct,
} from '@/lib/boost-store/types'
import { numberLocaleFor, type Locale } from '@/i18n/config'

export type ProductExtrasCopy = {
  reviewsTitle: string
  reviewsEmpty: string
  reviewsSoon: string
  specsTitle: string
  specsBrand: string
  specsCategory: string
  specsType: string
  specsTypeDigital: string
  specsTypePhysical: string
  specsColors: string
  specsSizes: string
  specsFeatures: string
  instructionsTitle: string
  instructionsDigital: string
  instructionsPhysical: string
  instructionsEmpty: string
  complementaryTitle: string
  complementaryEmpty: string
  deliveryTitle: string
  deliveryDigital: string
  deliveryPickup: string
  deliveryPt: string
  deliveryEs: string
  deliveryEu: string
  deliveryNote: string
  learnMore: string
}

type ProductReview = {
  id: string
  author: string
  rating: number
  body: string
  createdAt?: string
}

function SpecRow({ label, value }: { label: string; value: string }) {
  if (!value) return null
  return (
    <div className="grid grid-cols-[8rem_minmax(0,1fr)] gap-3 border-b border-slate-100 py-2.5 text-sm last:border-0 md:grid-cols-[10rem_minmax(0,1fr)]">
      <dt className="font-semibold text-p1-ink/55">{label}</dt>
      <dd className="text-p1-ink/85">{value}</dd>
    </div>
  )
}

function ComplementaryCard({
  product,
  locale,
  numberLocale,
  ssrStoreHost,
}: {
  product: BoostProduct
  locale: Locale
  numberLocale: string
  ssrStoreHost?: boolean
}) {
  const href = useStoreHref(`/store/${product.id}`, locale, { ssrStoreHost })
  const images = productImageList(product)
  const img = images[0]
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-p1-red/35"
    >
      <div className="relative aspect-[4/5] bg-slate-50">
        {img ? (
          <Image
            src={img}
            alt={product.name}
            fill
            sizes="(max-width:768px) 50vw, 220px"
            className="object-cover transition duration-300 group-hover:scale-[1.02]"
          />
        ) : null}
      </div>
      <div className="space-y-1 p-3">
        <p className="line-clamp-2 text-sm font-semibold text-p1-ink">
          {product.name}
        </p>
        <p className="text-sm font-extrabold text-p1-red">
          {formatEuro(Number(product.price), numberLocale)}
        </p>
      </div>
    </Link>
  )
}

export function StoreProductExtras({
  product,
  related,
  locale,
  copy,
  reviews = [],
  ssrStoreHost = false,
}: {
  product: BoostProduct
  related: BoostProduct[]
  locale: Locale
  copy: ProductExtrasCopy
  reviews?: ProductReview[]
  ssrStoreHost?: boolean
}) {
  const numberLocale = numberLocaleFor(locale)
  const features = productFeatures(product)
  const colors = productColors(product)
  const sizes = productSizes(product)
  const deliveryCopy: DeliveryEstimateCopy = {
    deliveryDigital: copy.deliveryDigital,
    deliveryPickup: copy.deliveryPickup,
    deliveryPt: copy.deliveryPt,
    deliveryEs: copy.deliveryEs,
    deliveryEu: copy.deliveryEu,
    deliveryNote: copy.deliveryNote,
  }
  const delivery = deliveryEstimateForProduct(product, deliveryCopy)
  const instructions = product.is_digital
    ? copy.instructionsDigital
    : copy.instructionsPhysical

  return (
    <div className="space-y-12 border-t border-slate-200 pt-12">
      <section aria-labelledby="store-delivery-heading" className="space-y-4">
        <h2
          id="store-delivery-heading"
          className="font-[family-name:var(--font-display)] text-xl font-extrabold text-p1-ink md:text-2xl"
        >
          {copy.deliveryTitle}
        </h2>
        <ul className="space-y-3">
          {delivery.map((row) => (
            <li
              key={row.label}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
            >
              <p className="font-semibold text-p1-ink">{row.label}</p>
              <p className="mt-1 text-p1-ink/55">{row.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="store-specs-heading" className="space-y-4">
        <h2
          id="store-specs-heading"
          className="font-[family-name:var(--font-display)] text-xl font-extrabold text-p1-ink md:text-2xl"
        >
          {copy.specsTitle}
        </h2>
        <dl className="rounded-2xl border border-slate-200 bg-white px-4 py-1 md:px-5">
          <SpecRow
            label={copy.specsBrand}
            value={product.brand?.name || ''}
          />
          <SpecRow
            label={copy.specsCategory}
            value={product.category?.name || ''}
          />
          <SpecRow
            label={copy.specsType}
            value={
              product.is_digital
                ? copy.specsTypeDigital
                : copy.specsTypePhysical
            }
          />
          <SpecRow
            label={copy.specsColors}
            value={colors.map((c) => c.name).join(', ')}
          />
          <SpecRow label={copy.specsSizes} value={sizes.join(', ')} />
          <SpecRow
            label={copy.specsFeatures}
            value={features.join(' · ')}
          />
        </dl>
      </section>

      <section aria-labelledby="store-instructions-heading" className="space-y-4">
        <h2
          id="store-instructions-heading"
          className="font-[family-name:var(--font-display)] text-xl font-extrabold text-p1-ink md:text-2xl"
        >
          {copy.instructionsTitle}
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-p1-ink/75 md:text-base">
          {instructions || copy.instructionsEmpty}
        </p>
      </section>

      <section aria-labelledby="store-reviews-heading" className="space-y-4">
        <h2
          id="store-reviews-heading"
          className="font-[family-name:var(--font-display)] text-xl font-extrabold text-p1-ink md:text-2xl"
        >
          {copy.reviewsTitle}
        </h2>
        {reviews.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-5 py-8 text-center">
            <div className="mx-auto mb-3 flex justify-center gap-1 text-p1-red/40">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5" aria-hidden />
              ))}
            </div>
            <p className="text-sm font-semibold text-p1-ink">{copy.reviewsEmpty}</p>
            <p className="mt-1 text-sm text-p1-ink/50">{copy.reviewsSoon}</p>
          </div>
        ) : (
          <ul className="space-y-4">
            {reviews.map((review) => (
              <li
                key={review.id}
                className="rounded-2xl border border-slate-200 bg-white px-5 py-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-p1-ink">{review.author}</p>
                  <div
                    className="flex gap-0.5 text-p1-red"
                    aria-label={`${review.rating}/5`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < review.rating ? 'fill-current' : 'opacity-25'
                        }`}
                        aria-hidden
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-sm text-p1-ink/75">{review.body}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section
        aria-labelledby="store-complementary-heading"
        className="space-y-4"
      >
        <h2
          id="store-complementary-heading"
          className="font-[family-name:var(--font-display)] text-xl font-extrabold text-p1-ink md:text-2xl"
        >
          {copy.complementaryTitle}
        </h2>
        {related.length === 0 ? (
          <p className="text-sm text-p1-ink/55">{copy.complementaryEmpty}</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((item) => (
              <ComplementaryCard
                key={item.id}
                product={item}
                locale={locale}
                numberLocale={numberLocale}
                ssrStoreHost={ssrStoreHost}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

/** Optional: strip HTML blurb for future review sources. */
export function previewText(html: string, max = 160): string {
  const text = stripHtml(html)
  if (text.length <= max) return text
  return `${text.slice(0, max - 1)}…`
}
