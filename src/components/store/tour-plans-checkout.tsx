'use client'

import { FormEvent, useEffect, useMemo, useState } from 'react'
import {
  BOOST_EDGE_ANON_KEY,
  boostEdgeRootUrl,
} from '@/lib/boost-store/config'
import {
  getTourLandingCopy,
  type TourPlanCopy,
} from '@/lib/boost-store/tour-landing-i18n'
import { absoluteStoreHref } from '@/lib/boost-store/store-host'
import { TOUR_STORE_PRODUCT_ID } from '@/lib/boost-store/tour-product'
import { useLocale } from '@/i18n/use-locale'

type PlanId = TourPlanCopy['id']
type Billing = 'mensal' | 'anual'

const PLAN_PRICES: Record<PlanId, { mensal: string; anual: string }> = {
  bronze: { mensal: '9.90', anual: '8.42' },
  silver: { mensal: '19.90', anual: '16.92' },
  gold: { mensal: '29.90', anual: '25.42' },
  platinum: { mensal: '39.90', anual: '33.92' },
}

const PLAN_ACCENT: Record<PlanId, string> = {
  bronze: 'border-p1-red-deep/40',
  silver: 'border-slate-200',
  gold: 'border-p1-red-deep',
  platinum: 'border-p1-red/50',
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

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

/** SaaS Tour plan picker + Stripe checkout (productType saas-tour-subscription). */
export function TourPlansCheckout() {
  const locale = useLocale()
  const t = getTourLandingCopy(locale)
  const productPath = `/store/${TOUR_STORE_PRODUCT_ID}`
  const [billing, setBilling] = useState<Billing>('mensal')
  const [modalPlan, setModalPlan] = useState<PlanId | null>(null)
  const [orgName, setOrgName] = useState('')
  const [orgSlug, setOrgSlug] = useState('')
  const [slugManual, setSlugManual] = useState(false)
  const [ownerEmail, setOwnerEmail] = useState('')
  const [language, setLanguage] = useState<string | null>(null)
  const [currency, setCurrency] = useState('EUR')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successNotice, setSuccessNotice] = useState<string | null>(null)
  const checkoutLang = language ?? locale

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('subscription') !== 'success') return
    const slug = params.get('slug')
    const msg = slug
      ? t.successWithSlug.replace('{slug}', slug)
      : t.successGeneric
    const id = window.setTimeout(() => {
      setSuccessNotice(msg)
      window.history.replaceState({}, '', `${window.location.pathname}#precos`)
    }, 0)
    const clearId = window.setTimeout(() => setSuccessNotice(null), 10000)
    return () => {
      window.clearTimeout(id)
      window.clearTimeout(clearId)
    }
  }, [t.successGeneric, t.successWithSlug])

  const planLabel = useMemo(() => {
    if (!modalPlan) return ''
    const name = t.plans.find((p) => p.id === modalPlan)?.name || modalPlan
    const tpl = billing === 'anual' ? t.planLabelYearly : t.planLabelMonthly
    return tpl.replace('{name}', name)
  }, [modalPlan, billing, t])

  function openCheckout(plan: PlanId) {
    setModalPlan(plan)
    setError(null)
    setOrgName('')
    setOrgSlug('')
    setSlugManual(false)
    setOwnerEmail('')
    setLanguage(null)
    setCurrency('EUR')
  }

  function closeCheckout() {
    setModalPlan(null)
    setBusy(false)
    setError(null)
  }

  useEffect(() => {
    if (!modalPlan) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [modalPlan])

  async function submitCheckout(e: FormEvent) {
    e.preventDefault()
    if (!modalPlan) return
    const organizationName = orgName.trim()
    const organizationSlug = slugify(orgSlug.trim())
    const email = ownerEmail.trim()
    if (!organizationName || !organizationSlug || !email) {
      setError(t.errRequired)
      return
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(organizationSlug)) {
      setError(t.errSlug)
      return
    }
    setOrgSlug(organizationSlug)
    setBusy(true)
    setError(null)
    try {
      const response = await fetch(boostEdgeRootUrl(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${BOOST_EDGE_ANON_KEY}`,
        },
        body: JSON.stringify({
          productType: 'saas-tour-subscription',
          planType: modalPlan,
          billingPeriod: billing,
          organizationName,
          organizationSlug,
          ownerEmail: email,
          language: checkoutLang,
          currency,
          successUrl: `${absoluteStoreHref(productPath, { locale })}?subscription=success&slug=${encodeURIComponent(organizationSlug)}`,
          cancelUrl: `${absoluteStoreHref(productPath, { locale })}#precos`,
        }),
      })
      const data = await response.json()
      if (!response.ok || !data.url) {
        throw new Error(data.error || t.errCheckout)
      }
      window.location.href = data.url
    } catch (err) {
      setError(err instanceof Error ? err.message : t.errCheckout)
      setBusy(false)
    }
  }

  return (
    <section id="precos" className="scroll-mt-24 space-y-6 border-t border-slate-200 pt-10">
      {successNotice ? (
        <div className="fixed left-1/2 top-4 z-[110] -translate-x-1/2 rounded-xl bg-emerald-600 px-6 py-4 text-sm font-bold text-white shadow-xl">
          {successNotice}
        </div>
      ) : null}

      <div>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-p1-red-deep">
          {t.pricingEyebrow}
        </p>
        <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-extrabold md:text-3xl">
          {t.pricingTitle}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-p1-ink/65 md:text-base">
          {t.pricingLead}
        </p>
      </div>

      <div className="inline-flex rounded-full border border-slate-200 bg-white p-1 text-sm font-semibold">
        <button
          type="button"
          onClick={() => setBilling('mensal')}
          className={`rounded-full px-4 py-2 transition ${
            billing === 'mensal' ? 'bg-p1-red text-white' : 'text-p1-ink/70'
          }`}
        >
          {t.billingMonthly}
        </button>
        <button
          type="button"
          onClick={() => setBilling('anual')}
          className={`rounded-full px-4 py-2 transition ${
            billing === 'anual' ? 'bg-p1-red text-white' : 'text-p1-ink/70'
          }`}
        >
          {t.billingYearly}{' '}
          <span className="text-p1-red-deep">{t.billingSave}</span>
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {t.plans.map((plan) => {
          const price =
            billing === 'anual'
              ? PLAN_PRICES[plan.id].anual
              : PLAN_PRICES[plan.id].mensal
          return (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-2xl border bg-white p-5 ${PLAN_ACCENT[plan.id]}`}
            >
              {plan.popular ? (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-p1-red-deep px-3 py-0.5 text-[10px] font-bold uppercase text-white">
                  {t.popular}
                </span>
              ) : null}
              <h3 className="text-lg font-bold text-p1-ink">{plan.name}</h3>
              <p className="mt-2 text-2xl font-black text-p1-red-deep">
                {price}€
                <span className="text-sm font-semibold text-p1-ink/50">
                  {t.perMonth}
                </span>
              </p>
              {billing === 'anual' ? (
                <p className="mt-1 text-xs text-p1-ink/45">{plan.noteAnual}</p>
              ) : null}
              <p className="mt-2 text-sm font-semibold text-p1-red">{plan.limit}</p>
              <ul className="mt-3 flex-1 space-y-2 text-sm text-p1-ink/65">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => openCheckout(plan.id)}
                className="mt-5 w-full rounded-full bg-p1-red-deep py-2.5 text-sm font-bold text-white hover:brightness-110"
              >
                {t.choosePlan}
              </button>
            </div>
          )
        })}
      </div>
      <p className="text-center text-xs text-p1-ink/45">{t.pricingNote}</p>

      {modalPlan ? (
        <div className="fixed inset-0 z-[100]">
          <button
            type="button"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            aria-label={t.close}
            onClick={closeCheckout}
          />
          <div className="relative flex min-h-full items-center justify-center p-4">
            <div
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-p1-bg shadow-2xl"
              role="dialog"
              aria-modal="true"
            >
              <div className="border-b border-slate-200 bg-gradient-to-r from-p1-red/12 to-p1-red-deep/8 px-6 py-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-p1-red">
                      {t.modalSub}
                    </p>
                    <h3 className="mt-1 text-xl font-black text-p1-ink">
                      {t.modalTitle}
                    </h3>
                    <p className="mt-1 text-sm text-p1-ink/70">{planLabel}</p>
                  </div>
                  <button
                    type="button"
                    onClick={closeCheckout}
                    className="rounded-lg p-1.5 text-p1-ink/70 hover:bg-white/10"
                    aria-label={t.close}
                  >
                    ✕
                  </button>
                </div>
              </div>
              <form onSubmit={submitCheckout} className="space-y-4 p-6">
                <p className="text-sm text-p1-ink/65">{t.modalLead}</p>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-p1-ink/80">
                    {t.orgName}
                  </label>
                  <input
                    required
                    value={orgName}
                    onChange={(e) => {
                      setOrgName(e.target.value)
                      if (!slugManual) setOrgSlug(slugify(e.target.value))
                    }}
                    placeholder={t.orgNamePh}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-p1-ink focus:border-p1-red/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-p1-ink/80">
                    {t.orgSlug}
                  </label>
                  <div className="flex items-stretch overflow-hidden rounded-xl border border-slate-200 focus-within:border-p1-red/50">
                    <span className="flex items-center whitespace-nowrap border-r border-slate-200 bg-slate-100 px-3 text-xs text-p1-ink/45">
                      tour.padel1.app/
                    </span>
                    <input
                      required
                      value={orgSlug}
                      onChange={(e) => {
                        setSlugManual(e.target.value.trim().length > 0)
                        setOrgSlug(
                          e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '')
                        )
                      }}
                      pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                      placeholder="madrid-padel"
                      className="flex-1 border-0 bg-white px-3 py-3 font-mono text-sm text-p1-ink focus:outline-none"
                    />
                  </div>
                  <p className="mt-1 text-xs text-p1-ink/45">{t.orgSlugHint}</p>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-p1-ink/80">
                    {t.ownerEmail}
                  </label>
                  <input
                    type="email"
                    required
                    value={ownerEmail}
                    onChange={(e) => setOwnerEmail(e.target.value)}
                    placeholder="you@email.com"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-p1-ink focus:border-p1-red/50 focus:outline-none"
                  />
                  <p className="mt-1 text-xs text-p1-ink/45">{t.ownerEmailHint}</p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-p1-ink/80">
                      {t.language}
                    </label>
                    <select
                      value={checkoutLang}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-p1-ink"
                    >
                      <option value="pt">Português</option>
                      <option value="es">Español</option>
                      <option value="en">English</option>
                      <option value="fr">Français</option>
                      <option value="de">Deutsch</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-p1-ink/80">
                      {t.currency}
                    </label>
                    <select
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-p1-ink"
                    >
                      <option value="EUR">EUR (€)</option>
                      <option value="USD">USD ($)</option>
                      <option value="GBP">GBP (£)</option>
                      <option value="CHF">CHF (Fr.)</option>
                    </select>
                  </div>
                </div>
                {error ? (
                  <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-600">
                    {error}
                  </p>
                ) : null}
                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={closeCheckout}
                    className="flex-1 rounded-full border border-slate-200 px-4 py-3 text-sm font-bold"
                  >
                    {t.cancel}
                  </button>
                  <button
                    type="submit"
                    disabled={busy}
                    className="flex-1 rounded-full bg-p1-red-deep px-4 py-3 text-sm font-bold text-white disabled:opacity-60"
                  >
                    {busy ? t.redirecting : t.continuePay}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
