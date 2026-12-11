'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Suspense, useMemo } from 'react'
import { StoreFooter, StoreHeader } from '@/components/store/store-chrome'
import { ProductCatalog } from '@/components/store/product-catalog'
import {
  filterStoreCategories,
  filterStoreProducts,
} from '@/lib/boost-store/store-catalog'
import {
  localizeStoreCategories,
  localizeStoreProducts,
} from '@/lib/boost-store/localize'
import {
  PADEL1_LOGO_DARK_SRC,
} from '@/lib/boost-store/store-host'
import type {
  BoostBrand,
  BoostCategory,
  BoostProduct,
} from '@/lib/boost-store/types'
import { numberLocaleFor } from '@/i18n/config'
import { useDictionary } from '@/i18n/use-locale'
import { useStoreHref } from '@/lib/boost-store/use-store-path'

/**
 * Client store home so locale soft-nav (rewrite i18n) re-localizes copy + products
 * without a full page refresh.
 */
export function StoreHomeClient({
  rawProducts,
  rawCategories,
  brands,
  ssrStoreHost = false,
}: {
  rawProducts: BoostProduct[]
  rawCategories: BoostCategory[]
  brands: BoostBrand[]
  ssrStoreHost?: boolean
}) {
  const { locale, t } = useDictionary()
  const s = t.store
  const checkoutHref = useStoreHref('/store/checkout', locale)

  const categories = useMemo(() => {
    const localized = localizeStoreCategories(rawCategories, locale)
    return filterStoreCategories(localized)
  }, [rawCategories, locale])

  const products = useMemo(() => {
    const localized = localizeStoreProducts(rawProducts, locale)
    return filterStoreProducts(localized, rawCategories)
  }, [rawProducts, rawCategories, locale])

  return (
    <div className="min-h-screen bg-p1-bg text-p1-ink">
      <StoreHeader />

      {/* Full-bleed brand-first hero — first viewport: logo, headline, lead, CTAs */}
      <section className="relative isolate min-h-[min(92vh,40rem)] overflow-hidden border-b border-slate-200 md:min-h-[min(88vh,44rem)]">
        <Image
          src="/store/hero-gear.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="animate-hero-pan object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/88 via-[#0F172A]/72 to-[#E11D48]/45" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,_rgba(225,29,72,0.35),_transparent_55%)]" />

        <div className="relative mx-auto flex min-h-[min(92vh,40rem)] max-w-7xl flex-col justify-center px-5 py-16 md:min-h-[min(88vh,44rem)] md:px-10 md:py-20">
          <Image
            src={PADEL1_LOGO_DARK_SRC}
            alt="Padel1"
            width={320}
            height={116}
            className="animate-fade-up h-12 w-auto max-w-[min(100%,20rem)] object-contain object-left sm:h-14 sm:max-w-[24rem]"
            priority
          />
          <p className="animate-fade-up mt-5 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {s.brandName}
          </p>
          <h1 className="animate-fade-up-delay mt-3 max-w-2xl font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl">
            {s.title}
          </h1>
          <p className="animate-fade-up-delay-2 mt-4 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
            {s.lead}
          </p>
          <div className="animate-fade-up-delay-2 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#catalog"
              className="inline-flex items-center justify-center rounded-xl bg-p1-red px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-900/30 transition hover:-translate-y-0.5 hover:bg-p1-red-deep"
            >
              {s.heroCtaProducts}
            </a>
            <Link
              href={checkoutHref}
              className="inline-flex items-center justify-center rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/20"
            >
              {s.heroCtaCart}
            </Link>
          </div>
        </div>
      </section>

      <p className="border-b border-slate-200 bg-white px-5 py-3 text-center text-sm text-p1-ink/65 md:px-10">
        {s.fulfillmentBanner}
      </p>

      <main className="px-5 pb-20 md:px-10">
        <section id="catalog" className="mx-auto mt-12 max-w-7xl scroll-mt-24">
          <Suspense
            fallback={
              <p className="py-16 text-center text-sm text-p1-ink/50">…</p>
            }
          >
            <ProductCatalog
              products={products}
              categories={categories}
              brands={brands}
              locale={locale}
              numberLocale={numberLocaleFor(locale)}
              ssrStoreHost={ssrStoreHost}
              copy={{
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
                featured: s.featured,
                digital: s.digital,
                soldOut: s.soldOut,
                inStock: s.inStock,
                addToCart: s.addToCart,
                added: s.added,
                learnMore: s.learnMore,
                empty: s.empty,
                onlyLeft: s.onlyLeft,
                categoryTitle: s.categoryTitle,
                categoryDescription: s.categoryDescription,
                quantity: s.quantity,
                decreaseQty: s.decreaseQty,
                increaseQty: s.increaseQty,
                chooseOptions: s.chooseOptions,
              }}
            />
          </Suspense>
        </section>
      </main>
      <StoreFooter />
    </div>
  )
}
