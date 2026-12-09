'use client'

import Image from 'next/image'
import { StoreFooter, StoreHeader } from '@/components/store/store-chrome'
import { getOrganizersLandingCopy } from '@/lib/boost-store/organizers-landing-i18n'
import {
  PADEL1_INFO_EMAIL,
  PADEL1_LOGO_LIGHT_SRC,
} from '@/lib/boost-store/store-host'
import { useLocale } from '@/i18n/use-locale'

const WHATSAPP_HREF = 'https://wa.me/351969365059'
const WHATSAPP_LABEL = '+351 969 365 059'

function Check() {
  return (
    <svg
      className="mt-0.5 h-5 w-5 shrink-0 text-[#E11D48]"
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
        className="inline-flex items-center justify-center rounded-2xl bg-[#E11D48] px-6 py-4 text-center text-base font-bold text-white shadow-lg shadow-rose-200/80 transition hover:-translate-y-0.5 hover:bg-[#DC2626]"
      >
        {whatsappLabel}
      </a>
      <a
        href={`mailto:${PADEL1_INFO_EMAIL}`}
        className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-4 text-center text-base font-bold text-[#0F172A] transition hover:-translate-y-0.5 hover:border-rose-200 hover:text-[#E11D48]"
      >
        {emailLabel}
      </a>
    </div>
  )
}

export function OrganizersLandingClient() {
  const locale = useLocale()
  const t = getOrganizersLandingCopy(locale)

  return (
    <div className="p1-store min-h-screen bg-white text-[#0F172A]">
      <StoreHeader />

      <main>
        {/* Hero — Player landing composition: brand first, 2-col, no cards */}
        <section className="relative overflow-hidden border-b border-slate-100 px-5 pb-16 pt-10 md:px-10 md:pb-20 md:pt-14">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,_rgba(225,29,72,0.12),_transparent_55%)]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <div className="max-w-xl">
              <Image
                src={PADEL1_LOGO_LIGHT_SRC}
                alt="Padel1"
                width={220}
                height={108}
                className="animate-fade-up mb-6 h-12 w-auto max-w-[12rem] sm:h-14"
                priority
              />
              <p className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-rose-50 px-4 py-2 text-sm font-semibold text-[#E11D48]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#E11D48]" />
                {t.heroEyebrow}
              </p>
              <h1
                className="animate-fade-up-delay mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-[#0F172A] sm:text-5xl lg:text-6xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {t.heroTitle}
                <span className="mt-1 block text-[#E11D48]">
                  {t.heroTitleAccent}
                </span>
              </h1>
              <p className="animate-fade-up-delay-2 mt-5 max-w-lg text-base leading-relaxed text-slate-600 md:text-lg">
                {t.heroLead}
              </p>
              <ContactCtas
                whatsappLabel={t.ctaWhatsApp}
                emailLabel={t.ctaEmail}
                className="animate-fade-up-delay-2 mt-8"
              />
              <p className="mt-4 text-xs text-slate-400">
                {WHATSAPP_LABEL} · {PADEL1_INFO_EMAIL}
              </p>
            </div>

            <div className="animate-fade-up-delay-2 relative mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none">
              <div className="pointer-events-none absolute -inset-8 rounded-[2rem] bg-[radial-gradient(circle_at_center,_rgba(225,29,72,0.16),_transparent_65%)] blur-2xl" />
              <Image
                src="/store/tour-desktop.png"
                alt={t.mockupAlt}
                width={1824}
                height={1689}
                className="relative h-auto w-full drop-shadow-[0_24px_60px_rgba(15,23,42,0.18)]"
                sizes="(max-width: 1024px) 100vw, 560px"
                priority
              />
              <p className="relative mt-4 text-center text-xs font-bold uppercase tracking-[0.16em] text-[#E11D48]">
                {t.mockupCaption}
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-100 bg-[#F8FAFC] px-5 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#E11D48]">
              {t.valueEyebrow}
            </p>
            <h2
              className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t.valueTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600">{t.valueLead}</p>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {t.values.map((item, index) => (
                <div key={item.title} className="space-y-2">
                  <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-sm font-black text-[#E11D48] ring-1 ring-rose-100">
                    {index + 1}
                  </div>
                  <h3
                    className="text-lg font-bold text-[#0F172A]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="planos"
          className="border-b border-slate-100 bg-white px-5 py-16 md:px-10 md:py-20"
        >
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#E11D48]">
              {t.plansEyebrow}
            </p>
            <h2
              className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t.plansTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600">{t.plansLead}</p>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {t.plans.map((plan) => (
                <article
                  key={plan.id}
                  className={`relative flex flex-col rounded-2xl border p-6 ${
                    plan.popular
                      ? 'border-[#E11D48] bg-white shadow-[0_18px_50px_-30px_rgba(225,29,72,0.55)]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  {plan.popular ? (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#E11D48] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      {t.popular}
                    </span>
                  ) : null}
                  <h3
                    className="text-2xl font-extrabold text-[#0F172A]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#E11D48]">
                    {plan.limit}
                  </p>
                  <p className="mt-4 flex items-baseline gap-1">
                    <span
                      className="text-3xl font-extrabold text-[#E11D48]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {plan.price}
                    </span>
                    <span className="text-sm text-slate-500">{plan.period}</span>
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    {plan.yearlyNote}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-slate-700"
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
                      className={`inline-flex w-full items-center justify-center rounded-2xl px-5 py-3 text-sm font-bold transition ${
                        plan.popular
                          ? 'bg-[#E11D48] text-white hover:bg-[#DC2626]'
                          : 'border border-slate-200 text-[#0F172A] hover:border-rose-200 hover:text-[#E11D48]'
                      }`}
                    >
                      {t.ctaWhatsApp}
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-6 text-xs text-slate-400">{t.plansNote}</p>
          </div>
        </section>

        <section className="bg-[#F8FAFC] px-5 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-3xl px-2 text-center md:px-6">
            <Image
              src={PADEL1_LOGO_LIGHT_SRC}
              alt="Padel1"
              width={180}
              height={88}
              className="mx-auto mb-6 h-10 w-auto"
            />
            <h2
              className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t.ctaTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-600">{t.ctaLead}</p>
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
