'use client'

import { FormEvent, useState } from 'react'
import { CheckCircle2, MessageCircle } from 'lucide-react'
import { STORE_SUPPORT_EMAIL } from '@/lib/boost-store/store-host'
import { useDictionary } from '@/i18n/use-locale'

const inputCls =
  'w-full bg-black/40 border border-white/15 rounded-xl px-3 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-p1-red/50'

/**
 * Store support via Netlify Forms (`store-contact`) + WhatsApp.
 * Notifications go to the existing Netlify Forms inbox — no new paid mailbox.
 */
export function StoreSupportForm() {
  const { t } = useDictionary()
  const s = t.store
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)

    const form = e.currentTarget
    const formData = new FormData(form)
    const body = new URLSearchParams()
    formData.forEach((value, key) => {
      body.append(key, String(value))
    })

    try {
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      if (!res.ok) throw new Error('send failed')
      setDone(true)
      form.reset()
    } catch {
      setError(s.supportError)
    }
    setSubmitting(false)
  }

  return (
    <section
      id="store-support"
      className="rounded-2xl border border-white/12 bg-white/[0.04] p-5 md:p-6"
      aria-labelledby="store-support-heading"
    >
      <h2
        id="store-support-heading"
        className="font-[family-name:var(--font-display)] text-lg font-bold text-white"
      >
        {s.supportTitle}
      </h2>
      <p className="mt-1 text-sm text-white/60">{s.supportLead}</p>

      <div className="mt-4 flex flex-wrap gap-3 text-sm">
        <a
          href={`mailto:${STORE_SUPPORT_EMAIL}`}
          className="inline-flex items-center gap-1.5 font-semibold text-p1-red hover:underline"
        >
          {STORE_SUPPORT_EMAIL}
        </a>
        <a
          href="https://wa.me/351969365059"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-white/75 hover:text-p1-red"
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          {s.supportWhatsApp}
        </a>
      </div>

      {done ? (
        <div className="mt-5 space-y-3 py-2">
          <CheckCircle2 className="h-8 w-8 text-emerald-400" aria-hidden />
          <p className="text-sm font-semibold text-white">{s.supportSuccess}</p>
          <button
            type="button"
            onClick={() => setDone(false)}
            className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:border-p1-red/40 hover:text-p1-red"
          >
            {s.supportSend}
          </button>
        </div>
      ) : (
        <form
          name="store-contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={onSubmit}
          className="mt-5 space-y-3"
        >
          <input type="hidden" name="form-name" value="store-contact" />
          <p className="hidden">
            <label>
              bot: <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>
          <label className="block space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/45">
              {s.supportName} *
            </span>
            <input required name="name" className={inputCls} />
          </label>
          <label className="block space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/45">
              {s.supportEmail} *
            </span>
            <input required type="email" name="email" className={inputCls} />
          </label>
          <label className="block space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/45">
              {s.supportMessage} *
            </span>
            <textarea
              required
              name="message"
              rows={3}
              className={inputCls}
            />
          </label>
          {error ? (
            <p className="text-sm text-red-400">{error}</p>
          ) : null}
          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-p1-red px-5 py-2.5 text-sm font-bold text-white hover:bg-p1-red-deep disabled:opacity-60"
          >
            {submitting ? s.processing : s.supportSend}
          </button>
        </form>
      )}
    </section>
  )
}
