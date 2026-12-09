import { createBoostStoreClient } from '@/lib/boost-store/client'
import {
  compareStoreProducts,
  isProductSoldOut,
  type BoostBrand,
  type BoostCategory,
  type BoostProduct,
} from '@/lib/boost-store/types'

const PRODUCT_SELECT = `
  *,
  category:categories(id, name, slug, description),
  brand:brands(id, name, slug)
`

export async function listActiveProducts(): Promise<BoostProduct[]> {
  const supabase = createBoostStoreClient()
  const base = () =>
    supabase.from('products').select(PRODUCT_SELECT).eq('active', true)

  // Prefer SQL pre-order when display_order exists; always re-sort in TS so
  // sold-out physical products sink (digitals with stock=0 stay in place).
  let { data, error } = await base()
    .order('is_featured', { ascending: false })
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: false })

  if (error) {
    const retry = await base()
      .order('is_featured', { ascending: false })
      .order('created_at', { ascending: false })
    data = retry.data
    error = retry.error
  }

  if (error) {
    console.error('[boost-store] products', error.message)
    return []
  }

  const list = ((data as BoostProduct[]) || []).slice()
  list.sort(compareStoreProducts)
  return list
}

export async function getProductById(
  id: string
): Promise<BoostProduct | null> {
  const supabase = createBoostStoreClient()
  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_SELECT)
    .eq('id', id)
    .eq('active', true)
    .maybeSingle()

  if (error) {
    console.error('[boost-store] product', error.message)
    return null
  }
  return (data as BoostProduct) || null
}

/** Same category / brand first; excludes sold-out physical and self. */
export async function listRelatedProducts(
  product: BoostProduct,
  limit = 4
): Promise<BoostProduct[]> {
  const all = await listActiveProducts()
  const others = all.filter(
    (p) => p.id !== product.id && !isProductSoldOut(p)
  )
  const sameCategory = others.filter(
    (p) =>
      product.category_id &&
      (p.category_id === product.category_id ||
        p.category?.id === product.category_id)
  )
  const sameBrand = others.filter(
    (p) =>
      product.brand_id &&
      (p.brand_id === product.brand_id || p.brand?.id === product.brand_id) &&
      !sameCategory.some((c) => c.id === p.id)
  )
  const rest = others.filter(
    (p) =>
      !sameCategory.some((c) => c.id === p.id) &&
      !sameBrand.some((b) => b.id === p.id)
  )
  return [...sameCategory, ...sameBrand, ...rest].slice(0, limit)
}

export async function listActiveCategories(): Promise<BoostCategory[]> {
  const supabase = createBoostStoreClient()
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('active', true)
    .order('display_order', { ascending: true })

  if (error) {
    console.error('[boost-store] categories', error.message)
    return []
  }
  return (data as BoostCategory[]) || []
}

export async function listActiveBrands(): Promise<BoostBrand[]> {
  const supabase = createBoostStoreClient()
  const { data, error } = await supabase
    .from('brands')
    .select('*')
    .eq('active', true)
    .order('name', { ascending: true })

  if (error) {
    console.error('[boost-store] brands', error.message)
    return []
  }
  return (data as BoostBrand[]) || []
}

export function formatEuro(value: number, locale = 'pt-PT'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
  }).format(value)
}
