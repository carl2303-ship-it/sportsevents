import type { Metadata } from 'next'
import { OrganizersLandingClient } from '@/components/store/organizers-landing-client'
import { getOrganizersLandingCopy } from '@/lib/boost-store/organizers-landing-i18n'
import { storeCanonicalUrl } from '@/lib/boost-store/store-host'
import { getLocale } from '@/i18n/get-locale'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  const t = getOrganizersLandingCopy(locale)
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: storeCanonicalUrl('/organizers'),
    },
  }
}

export default function StoreOrganizersLandingPage() {
  return <OrganizersLandingClient />
}
