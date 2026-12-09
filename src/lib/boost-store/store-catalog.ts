import type { BoostCategory, BoostProduct } from '@/lib/boost-store/types'

/** Camp-booking category — hidden from Padel1 Store UI. */
export const STORE_HIDDEN_CATEGORY_SLUGS = new Set(['estagio'])

export function isStoreRetailCategory(category: BoostCategory | null | undefined): boolean {
  if (!category?.slug) return true
  return !STORE_HIDDEN_CATEGORY_SLUGS.has(category.slug)
}

/** Categories shown in store chips / sidebar (no Stages / Estágios). */
export function filterStoreCategories(categories: BoostCategory[]): BoostCategory[] {
  return categories.filter(isStoreRetailCategory)
}

/** Products for the retail catalogue (exclude camp/stage bookings). */
export function filterStoreProducts(
  products: BoostProduct[],
  categories: BoostCategory[]
): BoostProduct[] {
  const hiddenIds = new Set(
    categories
      .filter((c) => !isStoreRetailCategory(c))
      .map((c) => c.id)
  )
  if (hiddenIds.size === 0) return products
  return products.filter((p) => {
    const slug = p.category?.slug
    if (slug && STORE_HIDDEN_CATEGORY_SLUGS.has(slug)) return false
    if (p.category_id && hiddenIds.has(p.category_id)) return false
    return true
  })
}
