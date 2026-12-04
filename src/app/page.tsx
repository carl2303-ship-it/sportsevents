'use client'

import Image from 'next/image'
import Link from 'next/link'
import { SiteFooter, SiteHeader } from '@/components/site-chrome'
import { BrandLogo } from '@/components/brand-logo'
import { withLocale } from '@/i18n/config'
import { useDictionary } from '@/i18n/use-locale'
import {
  storeCanonicalUrl,
  toPublicStorePath,
} from '@/lib/boost-store/store-host'

const HERO_IMAGE = '/home/hero.jpg'

/** Carlos product shots for homepage Pro Gear — static assets, not live store catalog images. */
const PRO_GEAR_IMAGES = [
  {
    src: '/home/pro-gear/racket-carbon.jpg',
    alt: 'Custom 3K carbon fiber padel racket protectors',
  },
  {
    src: '/home/pro-gear/4on-overgrip.jpg',
    alt: '4on Premium Comfort Overgrips, 3-pack',
  },
  {
    src: '/home/pro-gear/nduranz-zero-drink.jpg',
    alt: 'NDURANZ Zero Drink Citrus electrolytes',
  },
] as const

export default function Home() {
  const { locale, t } = useDictionary()
  const h = t.home

  return (
    <div className="min-h-screen bg-navy text-app-white">
      <SiteHeader transparent />

      <section className="relative min-h-[100svh] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={HERO_IMAGE}
            alt={h.heroAlt}
            fill
            priority
            className="object-cover animate-hero-pan"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/75 via-navy/55 to-navy" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(6,182,212,0.22),_transparent_55%)]" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center items-center text-center px-5 md:px-10 pb-14 md:pb-20 pt-28 md:pt-32">
          <BrandLogo
            href={null}
            variant="full"
            priority
            className="h-52 w-auto max-w-[min(96vw,56rem)] sm:h-64 md:h-80 lg:h-[22rem] xl:h-96 mx-auto animate-fade-up drop-shadow-[0_12px_40px_rgba(0,0,0,0.7)]"
          />

          <p className="animate-fade-up mt-8 md:mt-10 font-mono text-[10px] sm:text-xs uppercase tracking-[0.22em] text-cyan">
            {h.heroEyebrow}
          </p>

          <h1 className="animate-fade-up-delay mt-4 max-w-4xl font-[family-name:var(--font-display)] text-2xl sm:text-3xl md:text-5xl font-bold leading-tight text-app-white">
            {h.heroTitle}
          </h1>

          <p className="animate-fade-up-delay mt-4 max-w-2xl text-base md:text-lg text-app-white/75">
            {h.heroText}
          </p>

          <div className="animate-fade-up-delay-2 mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              href="#hubs"
              className="animate-cta-glow inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-bold text-navy hover:brightness-110 transition"
            >
              {h.ctaBuild}
            </Link>
            <Link
              href={withLocale('/construir', locale)}
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-bold text-app-white hover:border-gold/50 hover:text-gold transition"
            >
              {h.ctaSecondary}
            </Link>
          </div>
        </div>
      </section>

      <section className="relative px-5 md:px-10 py-20 md:py-28 bg-gradient-to-b from-navy via-[#071a2e] to-navy">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">
            {h.formulaEyebrow}
          </p>
          <h2 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-3xl md:text-5xl font-extrabold tracking-tight">
            {h.formulaTitle}
          </h2>
          <p className="mt-5 max-w-3xl text-app-white/70 text-base md:text-lg leading-relaxed">
            {h.formulaLead}
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {h.formula.map((item, i) => (
              <div
                key={item.title}
                className="relative pl-5 border-l border-cyan/40 animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm md:text-base text-app-white/65 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="hubs" className="relative px-5 md:px-10 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold">
            {h.hubsEyebrow}
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl md:text-5xl font-extrabold tracking-tight max-w-3xl">
            {h.hubsTitle}
          </h2>

          <div className="mt-12 space-y-6">
            <DestinationRow
              flag="🇵🇹"
              title={h.hubs.algarve.title}
              tagline={h.hubs.algarve.tagline}
              text={h.hubs.algarve.text}
              highlights={h.hubs.algarve.highlights}
              href={withLocale('/destinos/algarve', locale)}
              image="/destinos/algarve-hub.jpg"
              learnMore={t.common.learnMore}
            />
            <DestinationRow
              flag="🇪🇸"
              title={h.hubs.barcelona.title}
              tagline={h.hubs.barcelona.tagline}
              text={h.hubs.barcelona.text}
              highlights={h.hubs.barcelona.highlights}
              href={withLocale('/destinos/barcelona', locale)}
              image="/destinos/barcelona.jpg"
              learnMore={t.common.learnMore}
              reverse
            />
            <DestinationRow
              flag="🇪🇸"
              title={h.hubs.marbella.title}
              tagline={h.hubs.marbella.tagline}
              text={h.hubs.marbella.text}
              highlights={h.hubs.marbella.highlights}
              href={withLocale('/destinos/marbella', locale)}
              image="/destinos/marbella.jpg"
              learnMore={t.common.learnMore}
            />
          </div>
        </div>
      </section>

      <section
        id="pro-gear"
        className="relative border-t border-white/10 px-5 md:px-10 py-20 md:py-28 bg-gradient-to-b from-navy via-[#0a2438] to-navy"
      >
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold">
            {h.proGearEyebrow}
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl md:text-5xl font-extrabold tracking-tight max-w-3xl">
            {h.proGearTitle}
          </h2>
          <p className="mt-5 max-w-2xl text-app-white/70 text-base md:text-lg leading-relaxed">
            {h.proGearLead}
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {h.proGearItems.map((item, i) => {
              const image = PRO_GEAR_IMAGES[i]
              return (
                <div
                  key={item.title}
                  className="relative animate-fade-up"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  {image ? (
                    <div className="relative mb-5 aspect-square overflow-hidden border border-white/10 bg-[#071525]">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  ) : null}
                  <div className="pl-5 border-l border-gold/40">
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm md:text-base text-app-white/65 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-14">
            <Link
              href={storeCanonicalUrl(
                toPublicStorePath(withLocale('/store', locale))
              )}
              className="inline-flex items-center justify-center rounded-full border border-gold/50 bg-gold/10 px-6 py-3 text-sm font-bold text-gold hover:bg-gold hover:text-navy transition"
            >
              {h.proGearCta}
            </Link>
          </div>
        </div>
      </section>

      <section className="relative border-t border-white/10 px-5 md:px-10 py-20 md:py-28 bg-gradient-to-br from-navy via-[#0c4a6e]/25 to-navy">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">
            {h.b2bEyebrow}
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl md:text-5xl font-extrabold tracking-tight">
            {h.b2bTitle}
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10">
            {h.audiences.map((a) => (
              <div key={a.title}>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-gold">
                  {a.title}
                </h3>
                <p className="mt-3 text-sm md:text-base text-app-white/65 leading-relaxed">
                  {a.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <Link
              href={withLocale('/construir', locale)}
              className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-bold text-navy hover:brightness-110 transition"
            >
              {h.ctaSecondary}
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}

function DestinationRow({
  flag,
  title,
  tagline,
  text,
  highlights,
  href,
  image,
  learnMore,
  reverse = false,
}: {
  flag: string
  title: string
  tagline: string
  text: string
  highlights: readonly string[]
  href: string
  image: string
  learnMore: string
  reverse?: boolean
}) {
  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden rounded-none lg:rounded-2xl border border-white/10 ${
        reverse ? 'lg:[&>*:first-child]:order-2' : ''
      }`}
    >
      <div className="relative min-h-[240px] lg:min-h-[320px]">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/40 to-transparent" />
      </div>
      <div className="flex flex-col justify-center bg-[#071525] p-8 md:p-10">
        <p className="text-sm font-semibold text-cyan">
          {flag} {title}
        </p>
        <p className="mt-2 text-xs uppercase tracking-[0.14em] text-gold/90">
          {tagline}
        </p>
        <p className="mt-4 text-base text-app-white/75 leading-relaxed">{text}</p>
        <ul className="mt-4 space-y-1.5">
          {highlights.map((item) => (
            <li
              key={item}
              className="text-sm text-app-white/60 before:mr-2 before:text-cyan before:content-['•']"
            >
              {item}
            </li>
          ))}
        </ul>
        <Link
          href={href}
          className="mt-6 inline-flex w-fit text-sm font-bold text-gold hover:brightness-110 transition"
        >
          {learnMore}
        </Link>
      </div>
    </div>
  )
}
