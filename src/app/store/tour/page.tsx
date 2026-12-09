import { redirect } from 'next/navigation'
import { withLocale } from '@/i18n/config'
import { getLocale } from '@/i18n/get-locale'
import { TOUR_STORE_PRODUCT_ID } from '@/lib/boost-store/tour-product'

export const dynamic = 'force-dynamic'

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

/** Legacy /store/tour → Tour product page (plans + Learn more organizers). */
export default async function StoreTourLandingPage({ searchParams }: PageProps) {
  const locale = await getLocale()
  const params = await searchParams
  const qs = new URLSearchParams()
  for (const [key, value] of Object.entries(params || {})) {
    if (typeof value === 'string') qs.set(key, value)
    else if (Array.isArray(value) && value[0]) qs.set(key, value[0])
  }
  const base = withLocale(`/store/${TOUR_STORE_PRODUCT_ID}`, locale)
  const query = qs.toString()
  redirect(query ? `${base}?${query}` : `${base}#precos`)
}
