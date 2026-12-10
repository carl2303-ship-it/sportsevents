# stripe-checkout (SportsEvents)

Source of truth for the Stripe Edge Function.

- Project: `tprbpeacicadsbmvxcqk` (SportsEvents)
- Stripe account: SportsEvents (`acct_1UGyfc4pTyJz1twL`) — not Boost
- DB schema for store tables: `boost` (via `_shared/boostStoreClient.ts`)
- `supabase/config.toml`: `[functions.stripe-checkout] verify_jwt = false`

## Deploy (PowerShell, from sportsevents clone)

```powershell
cd C:\caminho\para\sportsevents
git pull origin main
npx supabase login
npx supabase functions deploy stripe-checkout --project-ref tprbpeacicadsbmvxcqk --no-verify-jwt
```

Do **not** deploy this from the boostpadel repo.

## Store promo codes (`?promo=`) — shared QR, 1× per person

**Public store host (QR / print / success URLs): only `https://store.padel1.app`.**  
`boostpadel.store` is discontinued. Postgres schema `boost.*` is not a domain.

Cart checkout (`/create-checkout-session`) accepts optional `promoCode` + `customerPhone`.

1. Store captures `https://store.padel1.app/?promo=TORNEIO20` → sessionStorage.
2. Checkout POSTs `promoCode`, `customerEmail`, `customerPhone`.
3. Function looks up a **shared** Stripe Promotion Code → `discounts`.
4. Per-person limit: table `boost.store_promo_redemptions` (email + phone).
   Not Stripe `max_redemptions=1` on the shared code.
5. Webhook `checkout.session.completed` marks the row `redeemed`.
6. Without `promoCode`, Checkout enables `allow_promotion_codes`.

Generate **one** shared code + print sheet (N copies of the same QR):

```powershell
$env:STRIPE_SECRET_KEY = "sk_live_..."   # SportsEvents
node scripts/generate-tournament-promo-codes.mjs --code TORNEIO20 --copies 12
```

SQL: `supabase/migrations/20260310180000_store_promo_redemptions.sql`  
Carlos guide: Project `docs/carlos-torneio-promo-qr.md`.
