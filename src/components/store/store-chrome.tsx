'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import {
  Suspense,
  useEffect,
  useId,
  useState,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { Menu, ShoppingBag, X } from 'lucide-react'
import {
  switchLocalePath,
  type Locale,
} from '@/i18n/config'
import { useDictionary } from '@/i18n/use-locale'
import { ConsentPreferencesLink } from '@/components/consent/ConsentPreferencesLink'
import {
  PADEL1_INFO_EMAIL,
  PADEL1_LOGO_LIGHT_SRC,
  STORE_SUPPORT_EMAIL,
  padel1CanonicalUrl,
} from '@/lib/boost-store/store-host'
import { useStoreHref } from '@/lib/boost-store/use-store-path'
import { StoreSupportForm } from '@/components/store/store-support-form'

const LEGAL_FOOTER_LINKS: {
  key:
    | 'legalSeller'
    | 'legalShipping'
    | 'legalReturns'
    | 'legalWarranties'
    | 'legalTerms'
    | 'legalPrivacy'
    | 'legalCookies'
    | 'legalDisputes'
  path: string
}[] = [
  { key: 'legalSeller', path: '/store/legal/seller' },
  { key: 'legalShipping', path: '/store/legal/shipping' },
  { key: 'legalReturns', path: '/store/legal/returns' },
  { key: 'legalWarranties', path: '/store/legal/warranties' },
  { key: 'legalTerms', path: '/store/legal/terms' },
  { key: 'legalPrivacy', path: '/store/legal/privacy' },
  { key: 'legalCookies', path: '/store/legal/cookies' },
  { key: 'legalDisputes', path: '/store/legal/disputes' },
]

function StoreLegalLink({
  path,
  label,
  locale,
}: {
  path: string
  label: string
  locale: Locale
}) {
  const href = useStoreHref(path, locale)
  return (
    <Link href={href} className="hover:text-[#E11D48]">
      {label}
    </Link>
  )
}

const activeLanguages: Locale[] = ['en', 'pt', 'es', 'fr', 'de']
const languageLabels: Record<Locale, string> = {
  en: 'EN',
  pt: 'PT',
  es: 'ES',
  fr: 'FR',
  de: 'DE',
}

function LocaleSwitcher() {
  const pathname = usePathname() || '/'
  const searchParams = useSearchParams()
  const { locale } = useDictionary()
  const search = searchParams?.toString()
    ? `?${searchParams.toString()}`
    : ''

  return (
    <div className="flex rounded-full border border-slate-200 bg-white p-0.5 text-[11px] font-semibold tracking-wide shadow-sm">
      {activeLanguages.map((l) => (
        <Link
          key={l}
          href={switchLocalePath(pathname, search, l)}
          hrefLang={l}
          className={`px-2 py-1 rounded-full transition-colors ${
            locale === l
              ? 'bg-[#E11D48] text-white'
              : 'text-slate-500 hover:text-[#0F172A]'
          }`}
        >
          {languageLabels[l]}
        </Link>
      ))}
    </div>
  )
}

/** Official light lockup (transparent red P+1.) → padel1.app; Store badge → store home. */
function StoreWordmark({
  storeHref,
  className = '',
}: {
  storeHref: string
  className?: string
}) {
  const { t } = useDictionary()
  const padel1Href = padel1CanonicalUrl('/')
  return (
    <div
      className={`inline-flex shrink-0 items-center gap-2.5 leading-none ${className}`}
      aria-label={t.store.brandName}
    >
      <Link
        href={padel1Href}
        className="inline-flex shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]/50"
      >
        {/* Intrinsic ~2076×757 — keep w-auto + roomy max so P+1. lockup is never clipped */}
        <Image
          src={PADEL1_LOGO_LIGHT_SRC}
          alt="Padel1"
          width={276}
          height={100}
          className="h-10 w-auto max-w-[min(100%,18rem)] object-contain object-left sm:h-11 sm:max-w-[20rem]"
          priority
        />
      </Link>
      <Link
        href={storeHref}
        className="hidden rounded-full bg-rose-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#E11D48] hover:bg-rose-100 sm:inline-flex"
      >
        {t.store.brandMark}
      </Link>
    </div>
  )
}

function CartIconLink({
  href,
  label,
  cartLabel,
  showLabel,
  className = '',
}: {
  href: string
  label: string
  cartLabel: string
  showLabel?: boolean
  className?: string
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1.5 transition-colors hover:text-[#E11D48] ${className}`}
      aria-label={`${label} — ${cartLabel}`}
    >
      <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden />
      {showLabel ? <span>{label}</span> : null}
    </Link>
  )
}

export function StoreHeader() {
  const { locale, t } = useDictionary()
  const s = t.store
  const pathname = usePathname() || '/'
  const [mobileOpen, setMobileOpen] = useState(false)
  const [portalReady, setPortalReady] = useState(false)
  const menuId = useId()

  const storeHomeHref = useStoreHref('/store', locale)
  const checkoutHref = useStoreHref('/store/checkout', locale)
  const homeHref = padel1CanonicalUrl('/')
  const tournamentsHref = padel1CanonicalUrl('/tournaments')
  const clubsHref = padel1CanonicalUrl('/clubs')
  const signInHref = padel1CanonicalUrl('/login')

  const [menuRoute, setMenuRoute] = useState(pathname)
  if (pathname !== menuRoute) {
    setMenuRoute(pathname)
    if (mobileOpen) setMobileOpen(false)
  }

  useEffect(() => {
    setPortalReady(true)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  const navLinks = [
    { href: homeHref, label: s.navHome },
    { href: tournamentsHref, label: s.navTournaments },
    { href: clubsHref, label: s.navClubs },
    { href: signInHref, label: s.navSignIn },
  ]

  const mobileDrawer = (
    <div
      className={`lg:hidden fixed inset-0 z-[60] transition-[visibility] duration-300 ${
        mobileOpen ? 'visible' : 'invisible pointer-events-none'
      }`}
      aria-hidden={!mobileOpen}
    >
      <button
        type="button"
        className={`absolute inset-0 bg-[#0F172A]/40 backdrop-blur-sm transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100' : 'opacity-0'
        }`}
        aria-label={t.nav.closeMenu}
        onClick={() => setMobileOpen(false)}
      />
      <aside
        id={menuId}
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.openMenu}
        className={`absolute inset-y-0 right-0 flex h-dvh w-[min(100%,20.5rem)] max-w-full flex-col border-l border-slate-200 bg-white shadow-2xl transition-transform duration-300 ease-out ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
          <StoreWordmark storeHref={storeHomeHref} />
          <button
            type="button"
            className="inline-flex rounded-full border border-slate-200 p-2 text-slate-600 hover:text-[#E11D48]"
            aria-label={t.nav.closeMenu}
            onClick={() => setMobileOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav
          className="flex-1 space-y-1 overflow-y-auto overscroll-contain px-4 py-5 text-sm font-semibold"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <Link
              key={`${link.href}-${link.label}`}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-3 text-slate-700 hover:bg-rose-50 hover:text-[#E11D48]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={checkoutHref}
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 rounded-lg px-3 py-3 text-slate-700 hover:bg-rose-50 hover:text-[#E11D48]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden />
            {s.cart}
          </Link>
        </nav>

        <div className="space-y-3 border-t border-slate-200 p-4 text-xs text-slate-500">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {s.legalNavTitle}
          </p>
          <div className="flex flex-col gap-1.5 text-sm font-semibold text-slate-600">
            {LEGAL_FOOTER_LINKS.map((item) => (
              <StoreLegalLink
                key={item.key}
                path={item.path}
                label={s[item.key]}
                locale={locale}
              />
            ))}
            <ConsentPreferencesLink className="text-left hover:text-[#E11D48]" />
          </div>
          <p>{s.poweredBy}</p>
          <a
            href={`mailto:${STORE_SUPPORT_EMAIL}`}
            className="hover:text-[#E11D48]"
          >
            {STORE_SUPPORT_EMAIL}
          </a>
        </div>
      </aside>
    </div>
  )

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 px-5 py-3 backdrop-blur-lg md:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <StoreWordmark storeHref={storeHomeHref} />

        <nav
          className="hidden items-center gap-1 text-sm font-semibold text-slate-600 lg:flex"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <Link
              key={`${link.href}-${link.label}`}
              href={link.href}
              className="px-3 py-2 transition hover:text-[#E11D48]"
            >
              {link.label}
            </Link>
          ))}
          <CartIconLink
            href={checkoutHref}
            label={s.cart}
            cartLabel={t.nav.cart}
            showLabel
            className="px-3 py-2 text-slate-600"
          />
        </nav>

        <div className="flex shrink-0 items-center gap-2 md:gap-3">
          <CartIconLink
            href={checkoutHref}
            label={s.cart}
            cartLabel={t.nav.cart}
            showLabel={false}
            className="rounded-full border border-slate-200 bg-white p-2 text-slate-700 hover:border-rose-200 hover:text-[#E11D48] lg:hidden"
          />
          <Suspense
            fallback={
              <div className="h-7 w-16 rounded-full border border-slate-200 bg-white" />
            }
          >
            <LocaleSwitcher />
          </Suspense>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white p-2 text-[#0F172A] transition-colors hover:border-rose-200 hover:text-[#E11D48] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls={menuId}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden />
            ) : (
              <Menu className="h-5 w-5" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {portalReady ? createPortal(mobileDrawer, document.body) : null}
    </header>
  )
}

function FooterLink({
  href,
  children,
}: {
  href: string
  children: ReactNode
}) {
  return (
    <Link href={href} className="hover:text-[#E11D48]">
      {children}
    </Link>
  )
}

export function StoreFooter() {
  const { locale, t } = useDictionary()
  const s = t.store
  const storeHomeHref = useStoreHref('/store', locale)
  const homeHref = padel1CanonicalUrl('/')
  const tournamentsHref = padel1CanonicalUrl('/tournaments')
  const clubsHref = padel1CanonicalUrl('/clubs')
  const signInHref = padel1CanonicalUrl('/login')

  return (
    <footer className="border-t border-slate-200 bg-white px-5 py-12 text-xs text-slate-500 md:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="space-y-8">
          <div className="space-y-4">
            <StoreWordmark storeHref={storeHomeHref} />
            <p className="max-w-xs text-sm text-slate-600">{s.footerBlurb}</p>
            <p className="text-sm font-semibold text-[#E11D48]">{s.poweredBy}</p>
            <a
              href={homeHref}
              className="inline-flex text-sm font-semibold text-slate-700 hover:text-[#E11D48]"
            >
              padel1.app →
            </a>
            <p className="text-sm text-slate-600">
              <a
                href={`mailto:${PADEL1_INFO_EMAIL}`}
                className="hover:text-[#E11D48]"
              >
                {PADEL1_INFO_EMAIL}
              </a>
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {s.footerContacts}
            </p>
            <p>
              <a
                href={`mailto:${STORE_SUPPORT_EMAIL}`}
                className="text-slate-700 hover:text-[#E11D48]"
              >
                {STORE_SUPPORT_EMAIL}
              </a>
            </p>
            <p className="text-slate-700">
              <a
                href="https://wa.me/351969365059"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E11D48]"
              >
                {s.supportWhatsApp} · +351 969 365 059
              </a>
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {s.pickupTitle}
            </p>
            <p className="whitespace-pre-line leading-relaxed text-slate-700">
              {s.pickupAddress}
            </p>
            <p className="leading-relaxed text-slate-500">
              {s.fulfillmentBanner}
            </p>
          </div>
        </div>

        <StoreSupportForm />
      </div>

      <div className="mx-auto mt-10 max-w-7xl space-y-4 border-t border-slate-200 pt-6 text-[11px] text-slate-400">
        <div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {s.legalNavTitle}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-600">
            {LEGAL_FOOTER_LINKS.map((item) => (
              <StoreLegalLink
                key={item.key}
                path={item.path}
                label={s[item.key]}
                locale={locale}
              />
            ))}
            <ConsentPreferencesLink className="hover:text-[#E11D48]" />
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4">
          <div className="flex flex-wrap gap-4">
            <FooterLink href={homeHref}>{s.navHome}</FooterLink>
            <FooterLink href={tournamentsHref}>{s.navTournaments}</FooterLink>
            <FooterLink href={clubsHref}>{s.navClubs}</FooterLink>
            <FooterLink href={signInHref}>{s.navSignIn}</FooterLink>
            <FooterLink href={storeHomeHref}>{s.brandName}</FooterLink>
          </div>
          <span>© {new Date().getFullYear()} Padel1.app · store.padel1.app</span>
        </div>
      </div>
    </footer>
  )
}
