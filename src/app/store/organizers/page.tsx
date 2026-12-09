import type { Metadata } from 'next'
import { OrganizersLandingClient } from '@/components/store/organizers-landing-client'
import { getOrganizersLandingCopy } from '@/lib/boost-store/organizers-landing-i18n'
import {
  PADEL1_ICON_VERSION,
  PADEL1_OG_BRAND_SRC,
  storeCanonicalUrl,
} from '@/lib/boost-store/store-host'
import { getLocale } from '@/i18n/get-locale'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  const t = getOrganizersLandingCopy(locale)
  const og = `${PADEL1_OG_BRAND_SRC}?v=${PADEL1_ICON_VERSION}`
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: storeCanonicalUrl('/organizers'),
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url: storeCanonicalUrl('/organizers'),
      siteName: 'Padel1 Store',
      images: [{ url: og, width: 1200, height: 630, alt: 'Padel1' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.metaTitle,
      description: t.metaDescription,
      images: [og],
    },
  }
}

export default function StoreOrganizersLandingPage() {
  return <OrganizersLandingClient />
}
