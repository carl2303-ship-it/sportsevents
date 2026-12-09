import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { StoreProductClient } from '@/components/store/store-product-client'
import { filterStoreCategories } from '@/lib/boost-store/store-catalog'
import {
  localizeStoreCategories,
  localizeStoreProduct,
  localizeStoreProducts,
} from '@/lib/boost-store/localize'
import {
  getProductById,
  listActiveBrands,
  listActiveCategories,
  listRelatedProducts,
} from '@/lib/boost-store/products'
import { isStoreHostRequest } from '@/lib/boost-store/store-host-server'
import { stripHtml } from '@/lib/boost-store/types'
import { getLocale } from '@/i18n/get-locale'

export const dynamic = 'force-dynamic'

type PageProps = { params: Promise<{ id: string }> }

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params
  const locale = await getLocale()
  const raw = await getProductById(id)
  if (!raw) return { title: 'Padel1 Store' }
  const product = localizeStoreProduct(raw, locale)
  return {
    title: `${product.name} — Padel1 Store`,
    description:
      stripHtml(product.short_description || product.description || '') ||
      undefined,
  }
}

export default async function StoreProductPage({ params }: PageProps) {
  const { id } = await params
  const locale = await getLocale()
  const [raw, rawCategories, brands, ssrStoreHost] = await Promise.all([
    getProductById(id),
    listActiveCategories(),
    listActiveBrands(),
    isStoreHostRequest(),
  ])
  if (!raw) notFound()

  const relatedRaw = await listRelatedProducts(raw, 4)
  const related = localizeStoreProducts(relatedRaw, locale)
  const categories = filterStoreCategories(
    localizeStoreCategories(rawCategories, locale)
  )

  return (
    <StoreProductClient
      raw={raw}
      related={related}
      categories={categories}
      brands={brands}
      ssrStoreHost={ssrStoreHost}
    />
  )
}
