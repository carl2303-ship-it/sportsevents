import type { Metadata } from 'next'
import { EbookLandingClient } from '@/components/store/ebook-landing-client'
import { getLocale } from '@/i18n/get-locale'
import type { Locale } from '@/i18n/config'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  const titles: Record<Locale, string> = {
    pt: 'Guia Completo de Equipamento de Padel - Ebook Gratuito | Padel1 Store',
    en: 'Complete Padel Equipment Guide - Free Ebook | Padel1 Store',
    es: 'Guía Completa de Equipamiento de Padel - Ebook Gratuito | Padel1 Store',
    fr: "Guide Complet de l'Équipement Padel - Ebook Gratuit | Padel1 Store",
    de: 'Kompletter Padel-Ausrüstungsguide - Kostenloses Ebook | Padel1 Store',
  }
  return {
    title: titles[locale] || titles.pt,
    description:
      'Descubra o que realmente faz diferença no equipamento de padel. Download gratuito do guia completo.',
  }
}

export default function EbookLandingPage() {
  return <EbookLandingClient />
}
