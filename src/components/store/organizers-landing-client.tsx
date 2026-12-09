'use client'

import Image from 'next/image'
import { StoreFooter, StoreHeader } from '@/components/store/store-chrome'
import { getOrganizersLandingCopy } from '@/lib/boost-store/organizers-landing-i18n'
import {
  PADEL1_ICON_VERSION,
  PADEL1_INFO_EMAIL,
  PADEL1_LOGO_SRC,
} from '@/lib/boost-store/store-host'
import { useLocale } from '@/i18n/use-locale'

const WHATSAPP_HREF = 'https://wa.me/351969365059'
const WHATSAPP_LABEL = '+351 969 365 059'

function Check() {
  return (
    <svg
      className="mt-0.5 h-5 w-5 shrink-0 text-p1-red"
      fill="currentColor"
      viewBox="0 0 20 20"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function ContactCtas({
  whatsappLabel,
  emailLabel,
  className = '',
}: {
  whatsappLabel: string
  emailLabel: string
  className?: string
}) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center rounded-xl bg-p1-red px-7 py-3.5 text-center text-sm font-bold text-white shadow-[0_12px_40px_-18px_rgba(225,29,72,0.9)] transition hover:brightness-110"
      >
        {whatsappLabel}
      </a>
      <a
        href={`mailto:${PADEL1_INFO_EMAIL}`}
        className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/5 px-7 py-3.5 text-center text-sm font-bold text-white transition hover:border-p1-red/60 hover:text-p1-red"
      >
        {emailLabel}
      </a>
    </div>
  )
}

export function OrganizersLandingClient() {
  const locale = useLocale()
  const t = getOrganizersLandingCopy(locale)
  const logoSrc = `${PADEL1_LOGO_SRC}?v=${PADEL1_ICON_VERSION}`

  return (
    <div className="min-h-screen bg-black text-white">
      <StoreHeader />

      <main>
        {/* Hero — brand first, Player/Clubes composition, no cards */}
        <section className="relative overflow-hidden border-b border-white/10 px-5 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,_rgba(225,29,72,0.28),_transparent_55%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_10%_90%,_rgba(220,38,38,0.12),_transparent_45%)]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <div className="max-w-xl">
              <Image
                src={logoSrc}
                alt="Padel1"
                width={220}
                height={113}
                className="animate-fade-up mb-7 h-12 w-auto sm:h-14"
                priority
              />
              <p className="animate-fade-up inline-flex rounded-full border border-p1-red/30 bg-p1-red/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-p1-red">
                {t.heroEyebrow}
              </p>
              <h1 className="animate-fade-up-delay mt-5 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
                <span className="text-white">{t.heroTitle}</span>{' '}
                <span className="text-p1-red">{t.heroTitleAccent}</span>
              </h1>
              <p className="animate-fade-up-delay-2 mt-5 max-w-lg text-base leading-relaxed text-white/65 md:text-lg">
                {t.heroLead}
              </p>
              <ContactCtas
                whatsappLabel={t.ctaWhatsApp}
                emailLabel={t.ctaEmail}
                className="animate-fade-up-delay-2 mt-8"
              />
              <p className="mt-4 text-xs text-white/40">
                {WHATSAPP_LABEL} · {PADEL1_INFO_EMAIL}
              </p>
            </div>

            <div className="animate-fade-up-delay-2 relative mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none">
              <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_center,_rgba(225,29,72,0.35),_transparent_65%)] blur-2xl" />
              <Image
                src="/store/tour-desktop.png"
                alt={t.mockupAlt}
                width={1824}
                height={1689}
                className="relative h-auto w-full drop-shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
                sizes="(max-width: 1024px) 100vw, 560px"
                priority
              />
              <p className="relative mt-4 text-center text-xs font-semibold uppercase tracking-[0.18em] text-p1-red/80">
                {t.mockupCaption}
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 bg-[#0a0a0a] px-5 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-p1-red">
              {t.valueEyebrow}
            </p>
            <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-extrabold md:text-4xl">
              {t.valueTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-white/60">{t.valueLead}</p>
            <div className="mt-10 grid gap-10 md:grid-cols-3">
              {t.values.map((item) => (
                <div key={item.title} className="space-y-2">
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/60">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="planos"
          className="border-b border-white/10 bg-black px-5 py-16 md:px-10 md:py-20"
        >
          <div className="mx-auto max-w-7xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-p1-red">
              {t.plansEyebrow}
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-extrabold md:text-4xl">
              {t.plansTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-white/60">{t.plansLead}</p>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {t.plans.map((plan) => (
                <article
                  key={plan.id}
                  className={`relative flex flex-col rounded-2xl border p-6 ${
                    plan.popular
                      ? 'border-p1-red bg-p1-red/10 shadow-[0_18px_50px_-30px_rgba(225,29,72,0.7)]'
                      : 'border-white/12 bg-white/[0.03]'
                  }`}
                >
                  {plan.popular ? (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-p1-red px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      {t.popular}
                    </span>
                  ) : null}
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-extrabold">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-p1-red">
                    {plan.limit}
                  </p>
                  <p className="mt-4 flex items-baseline gap-1">
                    <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-p1-red">
                      {plan.price}
                    </span>
                    <span className="text-sm text-white/45">{plan.period}</span>
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-white/45">
                    {plan.yearlyNote}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-white/75"
                      >
                        <Check />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <a
                      href={WHATSAPP_HREF}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-bold transition ${
                        plan.popular
                          ? 'bg-p1-red text-white hover:brightness-110'
                          : 'border border-white/20 text-white hover:border-p1-red/60 hover:text-p1-red'
                      }`}
                    >
                      {t.ctaWhatsApp}
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-6 text-xs text-white/40">{t.plansNote}</p>
          </div>
        </section>

        <section className="bg-[#0a0a0a] px-5 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-3xl px-2 text-center md:px-6">
            <Image
              src={logoSrc}
              alt="Padel1"
              width={180}
              height={93}
              className="mx-auto mb-6 h-10 w-auto"
            />
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold md:text-4xl">
              {t.ctaTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/60">{t.ctaLead}</p>
            <ContactCtas
              whatsappLabel={t.ctaWhatsApp}
              emailLabel={t.ctaEmail}
              className="mt-8 justify-center"
            />
          </div>
        </section>
      </main>

      <StoreFooter />
    </div>
  )
}
