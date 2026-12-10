#!/usr/bin/env node
/**
 * Cria/reutiliza 1 Cupão Stripe 20% + 1 Promotion Code PARTILHADO (ex. TORNEIO20)
 * e gera folha de impressão com N cópias do MESMO QR.
 *
 * Loja pública canónica (QR / URL / print): https://store.padel1.app
 * NÃO uses boostpadel.store (descontinuado).
 *
 * Enforcement «1 uso por pessoa» NÃO é max_redemptions=1 no Stripe —
 * vive na tabela Postgres SE `boost.store_promo_redemptions`
 * (`boost` = schema SQL no projecto SportsEvents, NÃO um domínio).
 *
 * Uso (PowerShell):
 *
 *   $env:STRIPE_SECRET_KEY = "sk_live_..."   # conta SportsEvents
 *   node scripts/generate-tournament-promo-codes.mjs
 *
 * Opções:
 *   --code CODE        Código partilhado (default TORNEIO20)
 *   --copies N         Quantas cópias do mesmo QR na folha (default 12)
 *   --coupon-id ID     Reutilizar cupão Stripe existente
 *   --percent N        % do cupão se criar novo (default 20)
 *   --label TEXT       Nome do cupão / folha
 *   --base-url URL     Destino do QR (default https://store.padel1.app; só este host)
 *   --max-redemptions N  Limite global Stripe no código (default 500; não é 1× pessoa)
 *   --dry-run
 *   --out DIR
 */

const CANONICAL_STORE_ORIGIN = 'https://store.padel1.app'

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const Stripe = require('stripe')
const QRCode = require('qrcode')

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')

function parseArgs(argv) {
  const out = {
    code: 'TORNEIO20',
    copies: 12,
    couponId: null,
    percent: 20,
    label: 'Torneio 20%',
    baseUrl: CANONICAL_STORE_ORIGIN,
    maxRedemptions: 500,
    dryRun: false,
    outDir: null,
  }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    const next = () => argv[++i]
    if (a === '--code') out.code = String(next() || 'TORNEIO20').trim().toUpperCase()
    else if (a === '--copies') out.copies = Math.max(1, parseInt(next(), 10) || 12)
    else if (a === '--coupon-id') out.couponId = String(next() || '').trim() || null
    else if (a === '--percent') out.percent = Math.min(100, Math.max(1, parseInt(next(), 10) || 20))
    else if (a === '--label') out.label = String(next() || out.label)
    else if (a === '--base-url') out.baseUrl = String(next() || out.baseUrl).replace(/\/$/, '')
    else if (a === '--max-redemptions')
      out.maxRedemptions = Math.max(1, parseInt(next(), 10) || 500)
    else if (a === '--out') out.outDir = resolve(String(next() || ''))
    else if (a === '--dry-run') out.dryRun = true
    else if (a === '--count') {
      // legacy alias from v1 — now means print copies of the same QR
      out.copies = Math.max(1, parseInt(next(), 10) || 12)
      console.warn('Aviso: --count é legado; usa --copies (mesmo QR repetido).')
    } else if (a === '--help' || a === '-h') {
      console.log('Ex.: node scripts/generate-tournament-promo-codes.mjs --code TORNEIO20 --copies 12')
      process.exit(0)
    }
  }
  if (!/^[A-Z0-9_-]+$/.test(out.code) || out.code.length > 64) {
    console.error('Código inválido. Usa A-Z 0-9 _ - (ex. TORNEIO20).')
    process.exit(1)
  }
  // Public store host only — never boostpadel.store / Netlify legacy
  let host = ''
  try {
    host = new URL(out.baseUrl).hostname.toLowerCase()
  } catch {
    console.error(`--base-url inválido: ${out.baseUrl}`)
    process.exit(1)
  }
  if (host !== 'store.padel1.app') {
    console.error(
      `QR/URL da loja pública tem de ser ${CANONICAL_STORE_ORIGIN} (recebi host «${host}»).`
    )
    console.error('boostpadel.store está descontinuado. Schema Postgres boost.* ≠ domínio.')
    process.exit(1)
  }
  out.baseUrl = CANONICAL_STORE_ORIGIN
  return out
}

function stamp() {
  const d = new Date()
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`
}

function promoUrl(baseUrl, code) {
  return `${baseUrl}/?promo=${encodeURIComponent(code)}`
}

async function ensureCoupon(stripe, { couponId, percent, label, dryRun }) {
  if (couponId) {
    if (dryRun) return { id: couponId }
    const c = await stripe.coupons.retrieve(couponId)
    return { id: c.id, coupon: c }
  }

  const stableId = `torneio_${percent}_off`
  if (dryRun) return { id: stableId }

  try {
    const existing = await stripe.coupons.retrieve(stableId)
    console.log(`Cupão existente: ${existing.id} (${existing.percent_off}% off)`)
    return { id: existing.id, coupon: existing }
  } catch {
    /* create */
  }

  const created = await stripe.coupons.create({
    id: stableId,
    percent_off: percent,
    duration: 'once',
    name: label,
    metadata: {
      source: 'sportsevents-tournament-qr',
      purpose: 'shared_promo_per_person',
    },
  })
  console.log(`Cupão criado: ${created.id} (${created.percent_off}% off)`)
  return { id: created.id, coupon: created }
}

async function ensureSharedPromotionCode(stripe, { couponId, code, maxRedemptions, dryRun }) {
  if (dryRun) {
    return { id: `dry_${code}`, code }
  }

  const listed = await stripe.promotionCodes.list({ code, limit: 1 })
  const existing = listed.data[0]
  if (existing) {
    if (!existing.active) {
      const reactivated = await stripe.promotionCodes.update(existing.id, { active: true })
      console.log(`Promotion Code reactivado: ${reactivated.code} (${reactivated.id})`)
      return { id: reactivated.id, code: reactivated.code }
    }
    console.log(`Promotion Code existente: ${existing.code} (${existing.id})`)
    if (
      typeof existing.max_redemptions === 'number' &&
      existing.max_redemptions <= 1
    ) {
      console.warn(
        'AVISO: este código Stripe tem max_redemptions≤1. Para QR partilhado cria outro código ' +
          'ou sobe o limite no Dashboard. O limite por pessoa é a tabela SE, não o Stripe.'
      )
    }
    return { id: existing.id, code: existing.code }
  }

  const promo = await stripe.promotionCodes.create({
    coupon: couponId,
    code,
    // Alto de propósito — NÃO é o limite por pessoa
    max_redemptions: maxRedemptions,
    active: true,
    metadata: {
      source: 'sportsevents-tournament-qr',
      shared: 'true',
      per_person: 'db_store_promo_redemptions',
    },
  })
  console.log(`Promotion Code criado: ${promo.code} (${promo.id}), max_redemptions=${maxRedemptions}`)
  return { id: promo.id, code: promo.code }
}

function printSheetHtml({ code, url, qrDataUrl, copies, percent, label, generatedAt }) {
  const cards = Array.from({ length: copies }, (_, i) => `
    <article class="card">
      <img src="${qrDataUrl}" alt="QR ${code}" width="140" height="140" />
      <p class="code">${code}</p>
      <p class="hint">${percent}% · 1× pessoa · #${i + 1}</p>
    </article>`).join('\n')

  return `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8" />
  <title>${label} — QR partilhado ${code}</title>
  <style>
    @page { size: A4; margin: 12mm; }
    * { box-sizing: border-box; }
    body { font-family: "Segoe UI", system-ui, sans-serif; color: #0f172a; margin: 0; padding: 8mm; }
    header {
      display: flex; justify-content: space-between; align-items: baseline;
      border-bottom: 2px solid #e11d48; padding-bottom: 8px; margin-bottom: 14px;
    }
    header h1 { font-size: 18px; margin: 0; }
    header p { margin: 0; font-size: 11px; color: #64748b; }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10mm 6mm; }
    .card {
      border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px; text-align: center;
      break-inside: avoid; page-break-inside: avoid;
    }
    .card img { display: block; margin: 0 auto 6px; }
    .code {
      font-family: ui-monospace, Consolas, monospace; font-size: 13px; font-weight: 700;
      letter-spacing: 0.04em; margin: 0 0 2px;
    }
    .hint { margin: 0; font-size: 10px; color: #64748b; }
    .howto {
      margin-top: 16px; font-size: 11px; color: #475569;
      border-top: 1px dashed #cbd5e1; padding-top: 10px;
    }
    @media print { body { padding: 0; } .noprint { display: none; } }
  </style>
</head>
<body>
  <header>
    <h1>Padel1 Store · ${label}</h1>
    <p>1 QR partilhado · ${copies} cópias · ${generatedAt}</p>
  </header>
  <p class="noprint" style="font-size:13px;margin:0 0 12px;">
    Todos os QRs são iguais → <code>${url}</code> (loja pública
    <strong>store.padel1.app</strong> — não boostpadel.store).
    Abre no browser → <strong>Ctrl+P</strong>. Limite 1× por pessoa = email/telefone no checkout (não no Stripe).
  </p>
  <div class="grid">${cards}</div>
  <div class="howto">
    <strong>No torneio:</strong> toda a gente escaneia o mesmo QR →
    <code>https://store.padel1.app/?promo=${code}</code> → checkout com email → Stripe −${percent}%.
    Segunda compra com o mesmo email/telefone = bloqueada.
  </div>
</body>
</html>`
}

async function main() {
  const opts = parseArgs(process.argv.slice(2))
  const key = (process.env.STRIPE_SECRET_KEY || '').trim()
  if (!opts.dryRun && !key) {
    console.error('Falta STRIPE_SECRET_KEY (conta SportsEvents). Em PowerShell:')
    console.error('  $env:STRIPE_SECRET_KEY = "sk_live_..."')
    process.exit(1)
  }

  const stripe = opts.dryRun ? null : new Stripe(key, { apiVersion: '2024-11-20.acacia' })
  const outDir =
    opts.outDir || join(ROOT, 'scripts', 'out', `tournament-promo-shared-${stamp()}`)
  await mkdir(outDir, { recursive: true })

  const url = promoUrl(opts.baseUrl, opts.code)
  console.log(`Código partilhado: ${opts.code}`)
  console.log(`URL / QR: ${url}`)
  console.log(`Cópias na folha: ${opts.copies}`)
  console.log(`Saída: ${outDir}`)
  if (opts.dryRun) console.log('(dry-run — sem chamadas Stripe)')

  const coupon = await ensureCoupon(stripe, opts)
  const promo = await ensureSharedPromotionCode(stripe, {
    couponId: coupon.id,
    code: opts.code,
    maxRedemptions: opts.maxRedemptions,
    dryRun: opts.dryRun,
  })

  const qrDataUrl = await QRCode.toDataURL(url, {
    errorCorrectionLevel: 'M',
    margin: 1,
    width: 280,
    color: { dark: '#0F172A', light: '#FFFFFF' },
  })

  const meta = {
    code: promo.code,
    url,
    promotion_code_id: promo.id,
    coupon_id: coupon.id,
    percent: opts.percent,
    max_redemptions_stripe: opts.maxRedemptions,
    per_person:
      'Postgres SE schema.table boost.store_promo_redemptions (email + phone) — not a URL',
    public_store: CANONICAL_STORE_ORIGIN,
  }

  const csvPath = join(outDir, 'promo.csv')
  const htmlPath = join(outDir, 'print-sheet.html')
  const jsonPath = join(outDir, 'promo.json')

  await writeFile(
    csvPath,
    'code,url,promotion_code_id,coupon_id\n' +
      `${meta.code},${meta.url},${meta.promotion_code_id},${meta.coupon_id}\n`,
    'utf8'
  )
  await writeFile(jsonPath, JSON.stringify(meta, null, 2) + '\n', 'utf8')
  await writeFile(
    htmlPath,
    printSheetHtml({
      code: promo.code,
      url,
      qrDataUrl,
      copies: opts.copies,
      percent: opts.percent,
      label: opts.label,
      generatedAt: new Date().toISOString(),
    }),
    'utf8'
  )

  console.log('OK — 1 código partilhado')
  console.log(`CSV:   ${csvPath}`)
  console.log(`JSON:  ${jsonPath}`)
  console.log(`Print: ${htmlPath}`)
  console.log(
    'Lembra: SQL tabela boost.store_promo_redemptions (schema Postgres SE) + redeploy Edge.'
  )
  console.log(`QR público só em ${CANONICAL_STORE_ORIGIN} — nunca boostpadel.store.`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
