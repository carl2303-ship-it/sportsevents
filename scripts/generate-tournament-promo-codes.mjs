#!/usr/bin/env node
/**
 * Gera N Promotion Codes Stripe de uso único (20% off) + folha de impressão com QR.
 *
 * Uso (PowerShell — máquina do Carlos):
 *
 *   $env:STRIPE_SECRET_KEY = "sk_live_..."   # conta SportsEvents
 *   node scripts/generate-tournament-promo-codes.mjs --count 40
 *
 * Opções:
 *   --count N          Quantidade de códigos (default 40)
 *   --prefix PREFIX    Prefixo do código (default TORN)
 *   --coupon-id ID     Reutilizar cupão Stripe existente (senão cria/recupera)
 *   --percent N        Percentagem do cupão se criar novo (default 20)
 *   --label TEXT       Nome legível do cupão (default "Torneio 20%")
 *   --base-url URL     Destino do QR (default https://store.padel1.app)
 *   --dry-run          Só mostra o plano, não chama Stripe
 *   --out DIR          Pasta de saída (default scripts/out/tournament-promos-<stamp>)
 *
 * Saídas:
 *   codes.csv          code,url,promotion_code_id,coupon_id
 *   print-sheet.html   Folha A4 com QR + código (abrir no browser → Imprimir)
 */

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { randomBytes } from 'node:crypto'

const require = createRequire(import.meta.url)
const Stripe = require('stripe')
const QRCode = require('qrcode')

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')

function parseArgs(argv) {
  const out = {
    count: 40,
    prefix: 'TORN',
    couponId: null,
    percent: 20,
    label: 'Torneio 20%',
    baseUrl: 'https://store.padel1.app',
    dryRun: false,
    outDir: null,
  }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    const next = () => argv[++i]
    if (a === '--count') out.count = Math.max(1, parseInt(next(), 10) || 40)
    else if (a === '--prefix') out.prefix = String(next() || 'TORN').toUpperCase()
    else if (a === '--coupon-id') out.couponId = String(next() || '').trim() || null
    else if (a === '--percent') out.percent = Math.min(100, Math.max(1, parseInt(next(), 10) || 20))
    else if (a === '--label') out.label = String(next() || out.label)
    else if (a === '--base-url') out.baseUrl = String(next() || out.baseUrl).replace(/\/$/, '')
    else if (a === '--out') out.outDir = resolve(String(next() || ''))
    else if (a === '--dry-run') out.dryRun = true
    else if (a === '--help' || a === '-h') {
      console.log(`Ver cabeçalho do script. Ex.: node scripts/generate-tournament-promo-codes.mjs --count 40`)
      process.exit(0)
    }
  }
  return out
}

function stamp() {
  const d = new Date()
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`
}

function randomSuffix(len = 6) {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // sem I/O/0/1
  const bytes = randomBytes(len)
  let s = ''
  for (let i = 0; i < len; i++) s += alphabet[bytes[i] % alphabet.length]
  return s
}

function promoUrl(baseUrl, code) {
  return `${baseUrl}/?promo=${encodeURIComponent(code)}`
}

async function ensureCoupon(stripe, { couponId, percent, label, dryRun }) {
  if (couponId) {
    if (dryRun) return { id: couponId, created: false }
    const c = await stripe.coupons.retrieve(couponId)
    return { id: c.id, created: false, coupon: c }
  }

  // Prefer a stable id so re-runs reuse the same 20% coupon
  const stableId = `torneio_${percent}_off`
  if (dryRun) return { id: stableId, created: true }

  try {
    const existing = await stripe.coupons.retrieve(stableId)
    console.log(`Cupão existente: ${existing.id} (${existing.percent_off}% off)`)
    return { id: existing.id, created: false, coupon: existing }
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
      purpose: 'single_use_promo_codes',
    },
  })
  console.log(`Cupão criado: ${created.id} (${created.percent_off}% off)`)
  return { id: created.id, created: true, coupon: created }
}

async function createPromotionCode(stripe, { couponId, code, dryRun }) {
  if (dryRun) {
    return { id: `dry_${code}`, code }
  }
  const promo = await stripe.promotionCodes.create({
    coupon: couponId,
    code,
    max_redemptions: 1,
    active: true,
    metadata: {
      source: 'sportsevents-tournament-qr',
      single_use: 'true',
    },
  })
  return { id: promo.id, code: promo.code }
}

function csvEscape(v) {
  const s = String(v ?? '')
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`
  return s
}

function printSheetHtml({ rows, percent, label, generatedAt }) {
  const cards = rows
    .map(
      (r, i) => `
    <article class="card">
      <img src="${r.qrDataUrl}" alt="QR ${r.code}" width="140" height="140" />
      <p class="code">${r.code}</p>
      <p class="hint">${percent}% · uso único · #${i + 1}</p>
    </article>`
    )
    .join('\n')

  return `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8" />
  <title>${label} — códigos QR</title>
  <style>
    @page { size: A4; margin: 12mm; }
    * { box-sizing: border-box; }
    body {
      font-family: "Segoe UI", system-ui, sans-serif;
      color: #0f172a;
      margin: 0;
      padding: 8mm;
    }
    header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      border-bottom: 2px solid #e11d48;
      padding-bottom: 8px;
      margin-bottom: 14px;
    }
    header h1 { font-size: 18px; margin: 0; }
    header p { margin: 0; font-size: 11px; color: #64748b; }
    .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10mm 6mm;
    }
    .card {
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 8px;
      text-align: center;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .card img { display: block; margin: 0 auto 6px; }
    .code {
      font-family: ui-monospace, Consolas, monospace;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.04em;
      margin: 0 0 2px;
    }
    .hint { margin: 0; font-size: 10px; color: #64748b; }
    .howto {
      margin-top: 16px;
      font-size: 11px;
      color: #475569;
      border-top: 1px dashed #cbd5e1;
      padding-top: 10px;
    }
    @media print {
      body { padding: 0; }
      .noprint { display: none; }
    }
  </style>
</head>
<body>
  <header>
    <h1>Padel1 Store · ${label}</h1>
    <p>${rows.length} códigos · gerado ${generatedAt}</p>
  </header>
  <p class="noprint" style="font-size:13px;margin:0 0 12px;">
    Abre este ficheiro no browser → <strong>Ctrl+P</strong> → Imprimir.
    Cada QR abre <code>store.padel1.app/?promo=CÓDIGO</code> (20%, uso único).
  </p>
  <div class="grid">
    ${cards}
  </div>
  <div class="howto">
    <strong>No torneio:</strong> cada pessoa escaneia o seu QR → entra na loja com o código →
    adiciona produtos → checkout Stripe aplica ${percent}% automaticamente. Um código = uma compra.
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

  const stripe = opts.dryRun
    ? null
    : new Stripe(key, { apiVersion: '2024-11-20.acacia' })

  const outDir =
    opts.outDir ||
    join(ROOT, 'scripts', 'out', `tournament-promos-${stamp()}`)
  await mkdir(outDir, { recursive: true })

  console.log(`Gerar ${opts.count} códigos · prefixo ${opts.prefix} · ${opts.percent}%`)
  console.log(`Base URL: ${opts.baseUrl}/?promo=CODE`)
  console.log(`Saída: ${outDir}`)
  if (opts.dryRun) console.log('(dry-run — sem chamadas Stripe)')

  const coupon = await ensureCoupon(stripe, opts)
  const rows = []

  for (let i = 0; i < opts.count; i++) {
    let code = `${opts.prefix}-${randomSuffix(6)}`
    let promo
    try {
      promo = await createPromotionCode(stripe, {
        couponId: coupon.id,
        code,
        dryRun: opts.dryRun,
      })
    } catch (err) {
      // Colisão rara — tenta outro código
      code = `${opts.prefix}-${randomSuffix(7)}`
      promo = await createPromotionCode(stripe, {
        couponId: coupon.id,
        code,
        dryRun: opts.dryRun,
      })
      if (!promo) throw err
    }

    const url = promoUrl(opts.baseUrl, promo.code)
    const qrDataUrl = await QRCode.toDataURL(url, {
      errorCorrectionLevel: 'M',
      margin: 1,
      width: 280,
      color: { dark: '#0F172A', light: '#FFFFFF' },
    })
    rows.push({
      code: promo.code,
      url,
      promotion_code_id: promo.id,
      coupon_id: coupon.id,
      qrDataUrl,
    })
    process.stdout.write(`  ${i + 1}/${opts.count} ${promo.code}\r`)
  }
  process.stdout.write('\n')

  const csv = [
    'code,url,promotion_code_id,coupon_id',
    ...rows.map((r) =>
      [r.code, r.url, r.promotion_code_id, r.coupon_id].map(csvEscape).join(',')
    ),
  ].join('\n')

  const csvPath = join(outDir, 'codes.csv')
  const htmlPath = join(outDir, 'print-sheet.html')
  await writeFile(csvPath, csv + '\n', 'utf8')
  await writeFile(
    htmlPath,
    printSheetHtml({
      rows,
      percent: opts.percent,
      label: opts.label,
      generatedAt: new Date().toISOString(),
    }),
    'utf8'
  )

  console.log(`OK — ${rows.length} códigos`)
  console.log(`CSV:  ${csvPath}`)
  console.log(`Print: ${htmlPath}`)
  console.log('Abre print-sheet.html no Chrome/Edge e imprime (Ctrl+P).')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
