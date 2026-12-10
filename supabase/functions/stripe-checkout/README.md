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

## Store promo codes (`?promo=`)

Cart checkout (`/create-checkout-session`) accepts optional `promoCode`.

1. Store captures `https://store.padel1.app/?promo=CODE` → sessionStorage.
2. Checkout POSTs `promoCode` to this function.
3. Function looks up an active Stripe **Promotion Code** and sets
   `discounts: [{ promotion_code }]`.
4. Without `promoCode`, Checkout enables `allow_promotion_codes` so the
   customer can type a code manually.

Generate single-use codes (20% coupon + print sheet):

```powershell
$env:STRIPE_SECRET_KEY = "sk_live_..."   # SportsEvents
node scripts/generate-tournament-promo-codes.mjs --count 40
```

See Project docs: `carlos-torneio-promo-qr.md`.
