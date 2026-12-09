import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { StoreLegalPageClient } from '@/components/store/store-legal-page-client'
import {
  getStoreLegalPage,
  isStoreLegalSlug,
  STORE_LEGAL_SLUGS,
} from '@/lib/boost-store/store-legal-i18n'
import { getLocale } from '@/i18n/get-locale'

export const dynamic = 'force-dynamic'

type PageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return STORE_LEGAL_SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  if (!isStoreLegalSlug(slug)) return { title: 'Padel1 Store' }
  const locale = await getLocale()
  const page = getStoreLegalPage(slug, locale)
  return { title: page.metaTitle, description: page.metaDescription }
}

export default async function StoreLegalSlugPage({ params }: PageProps) {
  const { slug } = await params
  if (!isStoreLegalSlug(slug)) notFound()
  const locale = await getLocale()
  const page = getStoreLegalPage(slug, locale)
  return <StoreLegalPageClient page={page} slug={slug} />
}
