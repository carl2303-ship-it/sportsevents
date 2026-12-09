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
  PADEL1_INFO_EMAIL,
  STORE_SUPPORT_EMAIL,
  padel1CanonicalUrl,
} from '@/lib/boost-store/store-host'
import { useStoreHref } from '@/lib/boost-store/use-store-path'
import { StoreSupportForm } from '@/components/store/store-support-form'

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
              ? 'bg-p1-red text-white'
              : 'text-p1-ink/55 hover:text-p1-ink'
          }`}
        >
          {languageLabels[l]}
        </Link>
      ))}
    </div>
  )
}

/** Padel1 wordmark → padel1.app; Store mark → store home. */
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
      className={`inline-flex flex-col leading-none ${className}`}
      aria-label={t.store.brandName}
    >
      <Link
        href={padel1Href}
        className="font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight text-p1-ink sm:text-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-p1-red/50 rounded-md"
      >
        Padel<span className="text-p1-red">1</span>
      </Link>
      <Link
        href={storeHref}
        className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.22em] text-p1-red-deep hover:text-p1-red"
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
      className={`inline-flex items-center gap-1.5 transition-colors hover:text-p1-red ${className}`}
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
        className={`absolute inset-0 bg-p1-ink/40 backdrop-blur-sm transition-opacity duration-300 ${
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
            className="inline-flex rounded-full border border-slate-200 p-2 text-p1-ink/70 hover:text-p1-red"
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
              className="flex items-center gap-2 rounded-lg px-3 py-3 text-p1-ink/85 hover:bg-p1-bg hover:text-p1-red"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={checkoutHref}
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 rounded-lg px-3 py-3 text-p1-ink/85 hover:bg-p1-bg hover:text-p1-red"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden />
            {s.cart}
          </Link>
        </nav>

        <div className="border-t border-slate-200 p-4 space-y-2 text-xs text-p1-ink/50">
          <p>{s.poweredBy}</p>
          <a
            href={`mailto:${STORE_SUPPORT_EMAIL}`}
            className="hover:text-p1-red"
          >
            {STORE_SUPPORT_EMAIL}
          </a>
        </div>
      </aside>
    </div>
  )

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md px-5 md:px-10 py-3">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 overflow-x-clip">
        <StoreWordmark storeHref={storeHomeHref} />

        <nav
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-p1-ink/70"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <Link
              key={`${link.href}-${link.label}`}
              href={link.href}
              className="hover:text-p1-red transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <CartIconLink
            href={checkoutHref}
            label={s.cart}
            cartLabel={t.nav.cart}
            showLabel
            className="text-p1-ink/70"
          />
        </nav>

        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          <CartIconLink
            href={checkoutHref}
            label={s.cart}
            cartLabel={t.nav.cart}
            showLabel={false}
            className="lg:hidden rounded-full border border-slate-200 bg-white p-2 text-p1-ink/80 hover:border-p1-red/40 hover:text-p1-red"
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
            className="lg:hidden inline-flex items-center justify-center rounded-full border border-slate-200 bg-white p-2 text-p1-ink hover:border-p1-red/40 hover:text-p1-red transition-colors"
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
    <Link href={href} className="hover:text-p1-red">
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
    <footer className="border-t border-slate-200 px-5 md:px-10 py-12 text-xs text-p1-ink/45 bg-white">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-8">
          <div className="space-y-4">
            <StoreWordmark storeHref={storeHomeHref} />
            <p className="text-sm text-p1-ink/60 max-w-xs">{s.footerBlurb}</p>
            <p className="text-sm font-semibold text-p1-red">{s.poweredBy}</p>
            <a
              href={homeHref}
              className="inline-flex text-sm font-semibold text-p1-ink/70 hover:text-p1-red"
            >
              padel1.app →
            </a>
            <p className="text-sm text-p1-ink/55">
              <a
                href={`mailto:${PADEL1_INFO_EMAIL}`}
                className="hover:text-p1-red"
              >
                {PADEL1_INFO_EMAIL}
              </a>
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <p className="text-[10px] uppercase tracking-wider text-p1-ink/40 font-bold">
              {s.footerContacts}
            </p>
            <p>
              <a
                href={`mailto:${STORE_SUPPORT_EMAIL}`}
                className="text-p1-ink/75 hover:text-p1-red"
              >
                {STORE_SUPPORT_EMAIL}
              </a>
            </p>
            <p className="text-p1-ink/75">
              <a
                href="https://wa.me/351969365059"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-p1-red"
              >
                {s.supportWhatsApp} · +351 969 365 059
              </a>
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <p className="text-[10px] uppercase tracking-wider text-p1-ink/40 font-bold">
              {s.pickupTitle}
            </p>
            <p className="whitespace-pre-line text-p1-ink/75 leading-relaxed">
              {s.pickupAddress}
            </p>
            <p className="text-p1-ink/55 leading-relaxed">
              {s.fulfillmentBanner}
            </p>
          </div>
        </div>

        <StoreSupportForm />
      </div>

      <div className="mx-auto max-w-7xl mt-10 pt-6 border-t border-slate-200 flex flex-wrap gap-4 justify-between text-[11px] text-p1-ink/40">
        <div className="flex flex-wrap gap-4">
          <FooterLink href={homeHref}>{s.navHome}</FooterLink>
          <FooterLink href={tournamentsHref}>{s.navTournaments}</FooterLink>
          <FooterLink href={clubsHref}>{s.navClubs}</FooterLink>
          <FooterLink href={signInHref}>{s.navSignIn}</FooterLink>
          <FooterLink href={storeHomeHref}>{s.brandName}</FooterLink>
        </div>
        <span>© {new Date().getFullYear()} Padel1.app · store.padel1.app</span>
      </div>
    </footer>
  )
}
