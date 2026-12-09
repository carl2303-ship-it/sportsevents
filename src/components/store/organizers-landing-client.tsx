'use client'

import Image from 'next/image'
import { StoreFooter, StoreHeader } from '@/components/store/store-chrome'
import { getOrganizersLandingCopy } from '@/lib/boost-store/organizers-landing-i18n'
import { PADEL1_INFO_EMAIL } from '@/lib/boost-store/store-host'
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
        className="inline-flex items-center justify-center rounded-full bg-p1-red px-7 py-3.5 text-center text-sm font-bold text-white transition hover:brightness-110"
      >
        {whatsappLabel}
      </a>
      <a
        href={`mailto:${PADEL1_INFO_EMAIL}`}
        className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-3.5 text-center text-sm font-bold text-p1-ink transition hover:border-p1-red/50 hover:text-p1-red"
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
    <div className="min-h-screen bg-p1-bg text-p1-ink">
      <StoreHeader />

      <main>
        <section className="relative overflow-hidden border-b border-slate-200 px-5 py-14 md:px-10 md:py-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(225,29,72,0.14),_transparent_55%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.55)_0%,transparent_42%)]" />
          <div className="relative mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="animate-fade-up mb-4 inline-flex rounded-full bg-p1-red/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-p1-red">
                {t.heroEyebrow}
              </p>
              <h1 className="animate-fade-up-delay font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                {t.heroTitle}
              </h1>
              <p className="animate-fade-up-delay-2 mx-auto mt-5 max-w-2xl text-base text-p1-ink/65 md:text-lg">
                {t.heroLead}
              </p>
              <ContactCtas
                whatsappLabel={t.ctaWhatsApp}
                emailLabel={t.ctaEmail}
                className="animate-fade-up-delay-2 mt-8 justify-center"
              />
              <p className="mt-4 text-xs text-p1-ink/45">
                {WHATSAPP_LABEL} · {PADEL1_INFO_EMAIL}
              </p>
            </div>

            <div className="animate-fade-up-delay-2 relative mx-auto mt-12 max-w-5xl">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_80px_-28px_rgba(15,23,42,0.35)]">
                <Image
                  src="/store/tour-desktop.png"
                  alt={t.mockupAlt}
                  width={1824}
                  height={1689}
                  className="h-auto w-full"
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 px-5 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-p1-red">
              {t.valueEyebrow}
            </p>
            <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-extrabold md:text-4xl">
              {t.valueTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-p1-ink/65">{t.valueLead}</p>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {t.values.map((item) => (
                <div key={item.title} className="space-y-2">
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-p1-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-p1-ink/65">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="planos"
          className="border-b border-slate-200 px-5 py-16 md:px-10 md:py-20"
        >
          <div className="mx-auto max-w-7xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-p1-red-deep">
              {t.plansEyebrow}
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-extrabold md:text-4xl">
              {t.plansTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-p1-ink/65">{t.plansLead}</p>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {t.plans.map((plan) => (
                <article
                  key={plan.id}
                  className={`flex flex-col rounded-2xl border bg-white p-6 ${
                    plan.highlight
                      ? 'border-p1-red shadow-[0_18px_50px_-30px_rgba(225,29,72,0.55)]'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-p1-red">
                        {plan.pack}
                      </p>
                      <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-extrabold">
                        {plan.name}
                      </h3>
                    </div>
                    {plan.addon ? (
                      <span className="rounded-full bg-p1-bg px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-p1-ink/55">
                        Add-on
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-4 flex items-baseline gap-1">
                    <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-p1-red">
                      {plan.price}
                    </span>
                    <span className="text-sm text-p1-ink/50">{plan.period}</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-p1-ink/65">
                    {plan.lead}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-p1-ink/75"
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
                      className={`inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-bold transition ${
                        plan.highlight
                          ? 'bg-p1-red text-white hover:brightness-110'
                          : 'border border-slate-200 text-p1-ink hover:border-p1-red/50 hover:text-p1-red'
                      }`}
                    >
                      {t.ctaWhatsApp}
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-6 text-xs text-p1-ink/45">{t.plansNote}</p>
          </div>
        </section>

        <section className="px-5 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-3xl rounded-3xl border border-p1-red/20 bg-gradient-to-br from-p1-red/10 via-white to-p1-red-deep/8 px-6 py-12 text-center md:px-12">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold md:text-4xl">
              {t.ctaTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-p1-ink/65">{t.ctaLead}</p>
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
