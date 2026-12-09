'use client'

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
import {
  padel1CanonicalUrl,
  siteCanonicalUrl,
} from '@/lib/boost-store/store-host'
import { withLocale } from '@/i18n/config'
import { useStoreHref } from '@/lib/boost-store/use-store-path'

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
    <div className="flex rounded-full border border-white/15 bg-black/25 p-0.5 text-[11px] font-semibold tracking-wide">
      {activeLanguages.map((l) => (
        <Link
          key={l}
          href={switchLocalePath(pathname, search, l)}
          hrefLang={l}
          className={`px-2 py-1 rounded-full transition-colors ${
            locale === l
              ? 'bg-cyan text-navy'
              : 'text-app-white/70 hover:text-app-white'
          }`}
        >
          {languageLabels[l]}
        </Link>
      ))}
    </div>
  )
}

function StoreWordmark({
  href,
  className = '',
}: {
  href: string
  className?: string
}) {
  const { t } = useDictionary()
  return (
    <Link
      href={href}
      className={`inline-flex flex-col leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 rounded-md ${className}`}
      aria-label={t.store.brandName}
    >
      <span className="font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight text-white sm:text-2xl">
        Padel<span className="text-cyan">1</span>
      </span>
      <span className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
        {t.store.brandMark}
      </span>
    </Link>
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
      className={`inline-flex items-center gap-1.5 transition-colors hover:text-app-white ${className}`}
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
  // Player app roots — padel1.app hosts home, tournaments & Elo rankings.
  const homeHref = padel1CanonicalUrl('/')
  const tournamentsHref = padel1CanonicalUrl('/')
  const playersHref = padel1CanonicalUrl('/')
  const privacyHref = siteCanonicalUrl(withLocale('/privacidade', locale))
  const termsHref = siteCanonicalUrl(withLocale('/termos', locale))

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
    { href: playersHref, label: s.navPlayers },
    { href: storeHomeHref, label: s.brandName },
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
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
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
        className={`absolute inset-y-0 right-0 flex h-dvh w-[min(100%,20.5rem)] max-w-full flex-col border-l border-white/10 bg-navy shadow-2xl transition-transform duration-300 ease-out ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
          <StoreWordmark href={storeHomeHref} />
          <button
            type="button"
            className="inline-flex rounded-full border border-white/15 p-2 text-app-white/80 hover:text-cyan"
            aria-label={t.nav.closeMenu}
            onClick={() => setMobileOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav
          className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 space-y-1 text-sm font-medium"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <Link
              key={`${link.href}-${link.label}`}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-3 text-app-white/90 hover:bg-white/5 hover:text-app-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={checkoutHref}
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 rounded-lg px-3 py-3 text-app-white/90 hover:bg-white/5 hover:text-app-white"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden />
            {s.cart}
          </Link>
        </nav>

        <div className="border-t border-white/10 p-4 space-y-2 text-xs text-app-white/50">
          <p>{s.poweredBy}</p>
          <div className="flex flex-wrap gap-3">
            <Link href={privacyHref} className="hover:text-cyan">
              {s.privacy}
            </Link>
            <Link href={termsHref} className="hover:text-cyan">
              {s.terms}
            </Link>
          </div>
        </div>
      </aside>
    </div>
  )

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/95 backdrop-blur-md px-5 md:px-10 py-3">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 overflow-x-clip">
        <StoreWordmark href={storeHomeHref} />

        <nav
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-app-white/80"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <Link
              key={`${link.href}-${link.label}`}
              href={link.href}
              className="hover:text-app-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <CartIconLink
            href={checkoutHref}
            label={s.cart}
            cartLabel={t.nav.cart}
            showLabel
            className="text-app-white/80"
          />
        </nav>

        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          <CartIconLink
            href={checkoutHref}
            label={s.cart}
            cartLabel={t.nav.cart}
            showLabel={false}
            className="lg:hidden rounded-full border border-white/15 bg-black/25 p-2 text-app-white/85 hover:border-cyan/40 hover:text-cyan"
          />
          <Suspense
            fallback={
              <div className="h-7 w-16 rounded-full border border-white/15 bg-black/25" />
            }
          >
            <LocaleSwitcher />
          </Suspense>
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center rounded-full border border-white/15 bg-black/25 p-2 text-app-white hover:border-cyan/40 hover:text-cyan transition-colors"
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
    <Link href={href} className="hover:text-cyan">
      {children}
    </Link>
  )
}

export function StoreFooter() {
  const { locale, t } = useDictionary()
  const s = t.store
  const storeHomeHref = useStoreHref('/store', locale)
  const homeHref = padel1CanonicalUrl('/')
  const tournamentsHref = padel1CanonicalUrl('/')
  const playersHref = padel1CanonicalUrl('/')

  return (
    <footer className="border-t border-white/10 px-5 md:px-10 py-12 text-xs text-app-white/45 bg-navy">
      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-4">
          <StoreWordmark href={storeHomeHref} />
          <p className="text-sm text-app-white/55 max-w-xs">{s.footerBlurb}</p>
          <p className="text-sm font-semibold text-cyan">{s.poweredBy}</p>
          <a
            href={homeHref}
            className="inline-flex text-sm font-semibold text-app-white/70 hover:text-cyan"
          >
            padel1.app →
          </a>
        </div>

        <div className="space-y-3 text-sm">
          <p className="text-[10px] uppercase tracking-wider text-app-white/40 font-bold">
            {s.footerContacts}
          </p>
          <p>
            <a
              href="mailto:store@padel1.app"
              className="text-app-white/75 hover:text-cyan"
            >
              store@padel1.app
            </a>
          </p>
          <p className="text-app-white/75">
            <a
              href="https://wa.me/351969365059"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan"
            >
              WhatsApp · +351 969 365 059
            </a>
          </p>
        </div>

        <div className="space-y-4 text-sm">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-app-white/40 font-bold">
              {s.pickupTitle}
            </p>
            <p className="mt-1 whitespace-pre-line text-app-white/75 leading-relaxed">
              {s.pickupAddress}
            </p>
          </div>
          <p className="text-app-white/55 leading-relaxed">{s.fulfillmentBanner}</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl mt-10 pt-6 border-t border-white/10 flex flex-wrap gap-4 justify-between text-[11px] text-app-white/40">
        <div className="flex flex-wrap gap-4">
          <FooterLink href={homeHref}>{s.navHome}</FooterLink>
          <FooterLink href={tournamentsHref}>{s.navTournaments}</FooterLink>
          <FooterLink href={playersHref}>{s.navPlayers}</FooterLink>
          <FooterLink href={storeHomeHref}>{s.brandName}</FooterLink>
          <FooterLink
            href={siteCanonicalUrl(withLocale('/privacidade', locale))}
          >
            {s.privacy}
          </FooterLink>
          <FooterLink href={siteCanonicalUrl(withLocale('/termos', locale))}>
            {s.terms}
          </FooterLink>
        </div>
        <span>© {new Date().getFullYear()} Padel1.app · store.padel1.app</span>
      </div>
    </footer>
  )
}
