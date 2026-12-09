'use client'

import Link from 'next/link'
import { StoreFooter, StoreHeader } from '@/components/store/store-chrome'
import { ConsentPreferencesLink } from '@/components/consent/ConsentPreferencesLink'
import {
  listStoreLegalNav,
  type StoreLegalPage,
  type StoreLegalSlug,
} from '@/lib/boost-store/store-legal-i18n'
import { useDictionary } from '@/i18n/use-locale'
import { useStoreHref } from '@/lib/boost-store/use-store-path'
import type { Locale } from '@/i18n/config'

function LegalNavLink({
  href,
  label,
  active,
  locale,
}: {
  href: string
  label: string
  active: boolean
  locale: Locale
}) {
  const storeHref = useStoreHref(href, locale)
  return (
    <Link
      href={storeHref}
      className={`rounded-lg px-3 py-2 font-semibold transition ${
        active
          ? 'bg-rose-50 text-[#E11D48]'
          : 'text-slate-600 hover:bg-slate-50 hover:text-[#E11D48]'
      }`}
    >
      {label}
    </Link>
  )
}

export function StoreLegalPageClient({
  page,
  slug,
}: {
  page: StoreLegalPage
  slug: StoreLegalSlug
}) {
  const { locale, t } = useDictionary()
  const s = t.store
  const storeHomeHref = useStoreHref('/store', locale)
  const nav = listStoreLegalNav(locale)

  return (
    <div className="min-h-screen bg-p1-bg text-p1-ink">
      <StoreHeader />
      <main className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-14">
        <div className="mb-8">
          <Link
            href={storeHomeHref}
            className="text-sm text-p1-ink/55 hover:text-p1-red"
          >
            ← {s.backToStore}
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14">
          <aside className="space-y-3 lg:sticky lg:top-24 lg:self-start">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {s.legalNavTitle}
            </p>
            <nav
              className="flex flex-col gap-1 text-sm"
              aria-label={s.legalNavTitle}
            >
              {nav.map((item) => (
                <LegalNavLink
                  key={item.slug}
                  href={item.href}
                  label={item.label}
                  active={item.slug === slug}
                  locale={locale}
                />
              ))}
            </nav>
            {slug === 'cookies' ? (
              <ConsentPreferencesLink className="mt-2 inline-flex text-sm font-semibold text-[#E11D48] hover:underline" />
            ) : null}
          </aside>

          <article className="max-w-3xl space-y-8 text-sm leading-relaxed text-p1-ink/75 md:text-base">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-p1-red">
                {page.eyebrow}
              </p>
              <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold text-p1-ink md:text-4xl">
                {page.title}
              </h1>
              <p className="mt-3 text-xs text-p1-ink/45">{page.updated}</p>
            </div>

            {page.sections.map((section) => (
              <section key={section.title} className="space-y-3">
                <h2 className="text-lg font-bold text-p1-ink">{section.title}</h2>
                {section.paragraphs?.map((p) => (
                  <p key={p.slice(0, 64)}>{p}</p>
                ))}
                {section.bullets ? (
                  <ul className="list-disc space-y-1 pl-5">
                    {section.bullets.map((b) => (
                      <li key={b.slice(0, 48)}>{b}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </article>
        </div>
      </main>
      <StoreFooter />
    </div>
  )
}
