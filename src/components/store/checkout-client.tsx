'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { useStoreCart } from '@/components/store/cart-context'
import { QuantityStepper } from '@/components/store/quantity-stepper'
import {
  BOOST_EDGE_ANON_KEY,
  boostEdgeCheckoutUrl,
} from '@/lib/boost-store/config'
import {
  clearStoredPromoCode,
  readStoredPromoCode,
} from '@/lib/boost-store/promo'
import { formatEuro } from '@/lib/boost-store/products'
import { absoluteStoreHref } from '@/lib/boost-store/store-host'
import { useStoreHref } from '@/lib/boost-store/use-store-path'
import { numberLocaleFor } from '@/i18n/config'
import { useDictionary } from '@/i18n/use-locale'

type ShippingOption = { name: string; cost: number; days: string }

type CheckoutCopy = {
  empty: string
  continueShopping: string
  title: string
  orderSummary: string
  subtotal: string
  shipping: string
  total: string
  remove: string
  quantity: string
  decreaseQty: string
  increaseQty: string
  customer: string
  name: string
  email: string
  phone: string
  nif: string
  address: string
  postal: string
  city: string
  country: string
  notes: string
  placeOrder: string
  processing: string
  selectShipping: string
  paymentSuccess: string
  paymentCanceled: string
  backToStore: string
  shipDigital: string
  shipDigitalDays: string
  shipPickup: string
  shipPickupDays: string
  shipFree: string
  shipStandard: string
  shipExpress: string
  days35: string
  days12: string
  days57: string
  days47: string
  days710: string
  countryPt: string
  countryPtIslands: string
  countryEs: string
  countryEu: string
  countryWorld: string
  errorGeneric: string
  promoInvalid: string
  promoAlreadyUsed: string
}

function shippingOptionsFor(
  country: string,
  subtotal: number,
  digitalOnly: boolean,
  c: CheckoutCopy
): ShippingOption[] {
  if (digitalOnly) {
    return [{ name: c.shipDigital, cost: 0, days: c.shipDigitalDays }]
  }
  const pickup: ShippingOption = {
    name: c.shipPickup,
    cost: 0,
    days: c.shipPickupDays,
  }
  switch (country) {
    case 'PT_CONTINENTAL':
      if (subtotal >= 100) {
        return [pickup, { name: c.shipFree, cost: 0, days: c.days35 }]
      }
      return [
        pickup,
        { name: c.shipStandard, cost: 4.95, days: c.days35 },
        { name: c.shipExpress, cost: 9.95, days: c.days12 },
      ]
    case 'PT_ISLANDS':
      if (subtotal >= 100) {
        return [pickup, { name: c.shipFree, cost: 0, days: c.days57 }]
      }
      return [
        pickup,
        { name: c.shipStandard, cost: 9.95, days: c.days57 },
      ]
    case 'ES':
      if (subtotal >= 100) {
        return [pickup, { name: c.shipFree, cost: 0, days: c.days47 }]
      }
      return [
        pickup,
        { name: c.shipStandard, cost: 7.95, days: c.days47 },
        { name: c.shipExpress, cost: 14.95, days: c.days12 },
      ]
    case 'EU':
      return [
        pickup,
        { name: c.shipStandard, cost: 14.95, days: c.days710 },
      ]
    default:
      return [
        pickup,
        { name: c.shipStandard, cost: 24.95, days: c.days710 },
      ]
  }
}

export function CheckoutClient() {
  const { locale, t } = useDictionary()
  const storeHomeHref = useStoreHref('/store', locale)
  const s = t.store
  const numberLocale = numberLocaleFor(locale)
  const copy = useMemo<CheckoutCopy>(
    () => ({
      empty: s.cartEmpty,
      continueShopping: s.continueShopping,
      title: s.checkoutTitle,
      orderSummary: s.orderSummary,
      subtotal: s.subtotal,
      shipping: s.shipping,
      total: s.total,
      remove: s.remove,
      quantity: s.quantity,
      decreaseQty: s.decreaseQty,
      increaseQty: s.increaseQty,
      customer: s.customer,
      name: s.name,
      email: s.email,
      phone: s.phone,
      nif: s.nif,
      address: s.address,
      postal: s.postal,
      city: s.city,
      country: s.country,
      notes: s.notes,
      placeOrder: s.placeOrder,
      processing: s.processing,
      selectShipping: s.selectShipping,
      paymentSuccess: s.paymentSuccess,
      paymentCanceled: s.paymentCanceled,
      backToStore: s.backToStore,
      shipDigital: s.shipDigital,
      shipDigitalDays: s.shipDigitalDays,
      shipPickup: s.shipPickup,
      shipPickupDays: s.shipPickupDays,
      shipFree: s.shipFree,
      shipStandard: s.shipStandard,
      shipExpress: s.shipExpress,
      days35: s.days35,
      days12: s.days12,
      days57: s.days57,
      days47: s.days47,
      days710: s.days710,
      countryPt: s.countryPt,
      countryPtIslands: s.countryPtIslands,
      countryEs: s.countryEs,
      countryEu: s.countryEu,
      countryWorld: s.countryWorld,
      errorGeneric: s.errorGeneric,
      promoInvalid: s.promoInvalid,
      promoAlreadyUsed: s.promoAlreadyUsed,
    }),
    [s]
  )
  const { items, subtotal, removeItem, setQuantity, clear, ready } =
    useStoreCart()
  const [country, setCountry] = useState('PT_CONTINENTAL')
  const [shippingIdx, setShippingIdx] = useState(0)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successFlash, setSuccessFlash] = useState(false)

  const digitalOnly =
    items.length > 0 && items.every((i) => i.type === 'digital')

  const options = useMemo(
    () => shippingOptionsFor(country, subtotal, digitalOnly, copy),
    [country, subtotal, digitalOnly, copy]
  )

  const shipping = options[Math.min(shippingIdx, options.length - 1)] || options[0]
  const total = Math.max(0, subtotal + (shipping?.cost || 0))

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('success') === 'true') {
      const id = window.setTimeout(() => {
        clear()
        setSuccessFlash(true)
        window.history.replaceState({}, '', window.location.pathname)
      }, 0)
      return () => window.clearTimeout(id)
    }
    if (params.get('canceled') === 'true') {
      const id = window.setTimeout(() => {
        setError(copy.paymentCanceled)
        window.history.replaceState({}, '', window.location.pathname)
      }, 0)
      return () => window.clearTimeout(id)
    }
  }, [clear, copy.paymentCanceled])

  if (!ready) {
    return <p className="text-sm text-p1-ink/50">…</p>
  }

  if (successFlash) {
    return (
      <div className="rounded-2xl border border-p1-red/30 bg-p1-red/10 p-8 text-center space-y-4">
        <p className="text-lg font-bold text-p1-ink">{copy.paymentSuccess}</p>
        <Link
          href={storeHomeHref}
          className="inline-flex text-p1-red hover:underline"
        >
          {copy.backToStore}
        </Link>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-4">
        <p className="text-p1-ink/60">{copy.empty}</p>
        <Link
          href={storeHomeHref}
          className="inline-flex rounded-xl bg-p1-red px-5 py-2.5 text-sm font-bold text-white"
        >
          {copy.continueShopping}
        </Link>
      </div>
    )
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    if (!shipping) {
      setError(copy.selectShipping)
      return
    }
    const form = e.currentTarget
    const fd = new FormData(form)
    setBusy(true)

    try {
      const orderNumber =
        'SE-' +
        Date.now() +
        '-' +
        Math.random().toString(36).slice(2, 11).toUpperCase()

      const orderData = {
        order_number: orderNumber,
        customer_name: String(fd.get('name') || ''),
        customer_email: String(fd.get('email') || ''),
        customer_phone: String(fd.get('phone') || ''),
        customer_nif: String(fd.get('nif') || '') || null,
        shipping_address: String(fd.get('address') || ''),
        postal_code: String(fd.get('postal') || ''),
        city: String(fd.get('city') || ''),
        country: country,
        shipping_method: shipping.name,
        shipping_cost: shipping.cost,
        payment_method: 'stripe',
        notes: String(fd.get('notes') || '') || null,
        items,
        subtotal,
        total,
        status: 'pending',
      }

      // Service-role via Next API — evita INSERT anon em boost.orders (RLS 401 no SE).
      const createRes = await fetch('/api/store/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      })
      const createJson = (await createRes.json().catch(() => ({}))) as {
        order?: { id: string }
        error?: string
      }
      if (!createRes.ok || !createJson.order?.id) {
        throw new Error(
          createJson.error ||
            `Não foi possível criar o pedido (${createRes.status}).`
        )
      }
      const order = createJson.order

      const promoCode = readStoredPromoCode()

      const response = await fetch(boostEdgeCheckoutUrl('/create-checkout-session'), {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${BOOST_EDGE_ANON_KEY}`,
          'Content-Type': 'application/json',
          apikey: BOOST_EDGE_ANON_KEY,
        },
        body: JSON.stringify({
          items,
          customerEmail: orderData.customer_email,
          customerPhone: orderData.customer_phone,
          customerName: orderData.customer_name,
          shippingMethod: { name: shipping.name, cost: shipping.cost },
          orderId: order.id,
          language: locale,
          promoCode: promoCode || undefined,
          successUrl: `${absoluteStoreHref('/store/checkout', { locale })}?success=true&order_id=${order.id}`,
          cancelUrl: `${absoluteStoreHref('/store/checkout', { locale })}?canceled=true`,
        }),
      })

      if (!response.ok) {
        const failText = await response.text()
        let failJson: { error?: string; code?: string } = {}
        try {
          failJson = JSON.parse(failText) as { error?: string; code?: string }
        } catch {
          /* plain text */
        }
        if (failJson.code === 'promo_already_used') {
          // Shared QR stays valid for others — only this person is blocked
          throw new Error(failJson.error || copy.promoAlreadyUsed)
        }
        if (failJson.code === 'promo_invalid') {
          clearStoredPromoCode()
          throw new Error(failJson.error || copy.promoInvalid)
        }
        throw new Error(failJson.error || failText || copy.errorGeneric)
      }
      const result = await response.json()
      if (result.error) throw new Error(result.error)
      if (!result.url) throw new Error(copy.errorGeneric)
      window.location.href = result.url
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : copy.errorGeneric)
      setBusy(false)
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <form onSubmit={onSubmit} className="space-y-5">
        <h2 className="font-[family-name:var(--font-display)] text-xl font-bold">
          {copy.customer}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field name="name" label={copy.name} required />
          <Field name="email" label={copy.email} type="email" required />
          <Field name="phone" label={copy.phone} required />
          <Field name="nif" label={copy.nif} />
          <Field name="address" label={copy.address} className="sm:col-span-2" required />
          <Field name="postal" label={copy.postal} required />
          <Field name="city" label={copy.city} required />
        </div>

        <label className="block space-y-1.5 text-sm">
          <span className="text-p1-ink/60">{copy.country}</span>
          <select
            value={country}
            onChange={(e) => {
              setCountry(e.target.value)
              setShippingIdx(0)
            }}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-p1-ink outline-none focus:border-p1-red"
          >
            <option value="PT_CONTINENTAL">{copy.countryPt}</option>
            <option value="PT_ISLANDS">{copy.countryPtIslands}</option>
            <option value="ES">{copy.countryEs}</option>
            <option value="EU">{copy.countryEu}</option>
            <option value="WORLD">{copy.countryWorld}</option>
          </select>
        </label>

        <fieldset className="space-y-2">
          <legend className="text-sm text-p1-ink/60">{copy.shipping}</legend>
          {options.map((opt, idx) => (
            <label
              key={`${opt.name}-${idx}`}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm has-[:checked]:border-p1-red/50"
            >
              <span className="flex items-center gap-3">
                <input
                  type="radio"
                  name="shipping"
                  checked={shippingIdx === idx}
                  onChange={() => setShippingIdx(idx)}
                />
                <span>
                  {opt.name}
                  <span className="ml-2 text-p1-ink/40">({opt.days})</span>
                </span>
              </span>
              <span className="font-semibold text-p1-red">
                {formatEuro(opt.cost, numberLocale)}
              </span>
            </label>
          ))}
        </fieldset>

        <label className="block space-y-1.5 text-sm">
          <span className="text-p1-ink/60">{copy.notes}</span>
          <textarea
            name="notes"
            rows={3}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-p1-ink outline-none focus:border-p1-red"
          />
        </label>

        {error ? <p className="text-sm text-red-400">{error}</p> : null}

        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-p1-red-deep px-6 py-3.5 text-sm font-extrabold text-p1-ink transition hover:bg-p1-red-deep/90 disabled:opacity-50"
        >
          {busy ? copy.processing : copy.placeOrder}
        </button>
      </form>

      <aside className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-[family-name:var(--font-display)] text-lg font-bold">
          {copy.orderSummary}
        </h2>
        <ul className="space-y-4 text-sm">
          {items.map((item) => (
            <li
              key={item.id}
              className="space-y-2 border-b border-slate-100 pb-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium text-p1-ink">{item.name}</p>
                  {item.sku || item.color || item.size ? (
                    <p className="mt-0.5 text-xs text-p1-ink/45">
                      {[
                        item.sku ? `SKU ${item.sku}` : null,
                        item.color,
                        item.size,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  ) : null}
                </div>
                <span className="shrink-0 font-semibold text-p1-red">
                  {formatEuro(item.price * item.quantity, numberLocale)}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <QuantityStepper
                  value={item.quantity}
                  onChange={(qty) => setQuantity(item.id, qty)}
                  min={0}
                  max={99}
                  decreaseLabel={copy.decreaseQty}
                  increaseLabel={copy.increaseQty}
                  size="sm"
                />
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="text-xs font-semibold text-p1-ink/45 transition hover:text-red-500"
                >
                  {copy.remove}
                </button>
              </div>
            </li>
          ))}
        </ul>
        <div className="space-y-1 text-sm">
          <Row label={copy.subtotal} value={formatEuro(subtotal, numberLocale)} />
          <Row
            label={copy.shipping}
            value={formatEuro(shipping?.cost || 0, numberLocale)}
          />
          <Row
            label={copy.total}
            value={formatEuro(total, numberLocale)}
            strong
          />
        </div>
      </aside>
    </div>
  )
}

function Field({
  name,
  label,
  type = 'text',
  required,
  className = '',
}: {
  name: string
  label: string
  type?: string
  required?: boolean
  className?: string
}) {
  return (
    <label className={`block space-y-1.5 text-sm ${className}`}>
      <span className="text-p1-ink/60">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-p1-ink outline-none focus:border-p1-red"
      />
    </label>
  )
}

function Row({
  label,
  value,
  strong,
}: {
  label: string
  value: string
  strong?: boolean
}) {
  return (
    <div
      className={`flex justify-between gap-3 ${strong ? 'pt-2 text-base font-bold text-p1-red' : 'text-p1-ink/70'}`}
    >
      <span>{label}</span>
      <span>{value}</span>
    </div>
  )
}
