-- HUB-167: 1 QR / 1 código partilhado (ex. TORNEIO20) + 1 uso por pessoa
-- Enforcement por email (e telefone) — NÃO por max_redemptions=1 no Stripe.
--
-- `boost` = schema Postgres no projecto SE (não é domínio).
-- Loja pública / QR: https://store.padel1.app  (NÃO boostpadel.store)
--
-- Correr no SQL Editor do projecto SportsEvents (tprbpeacicadsbmvxcqk).
-- Idempotente.

BEGIN;

CREATE TABLE IF NOT EXISTS boost.store_promo_redemptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  promo_code text NOT NULL,
  email_normalized text NOT NULL,
  phone_normalized text,
  status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'redeemed')),
  order_id uuid,
  stripe_session_id text,
  created_at timestamptz NOT NULL DEFAULT now(),
  redeemed_at timestamptz,
  CONSTRAINT store_promo_redemptions_promo_email_uidx
    UNIQUE (promo_code, email_normalized)
);

CREATE UNIQUE INDEX IF NOT EXISTS store_promo_redemptions_promo_phone_redeemed_uidx
  ON boost.store_promo_redemptions (promo_code, phone_normalized)
  WHERE status = 'redeemed'
    AND phone_normalized IS NOT NULL
    AND phone_normalized <> '';

CREATE INDEX IF NOT EXISTS store_promo_redemptions_promo_status_idx
  ON boost.store_promo_redemptions (promo_code, status);

COMMENT ON TABLE boost.store_promo_redemptions IS
  'Redenções de promo partilhado da loja (1× por email/telefone). Edge stripe-checkout.';

ALTER TABLE boost.store_promo_redemptions ENABLE ROW LEVEL SECURITY;

-- Só service_role (Edge / API). Sem policies anon — browser não escreve aqui.
REVOKE ALL ON TABLE boost.store_promo_redemptions FROM anon, authenticated;
GRANT ALL ON TABLE boost.store_promo_redemptions TO service_role;

COMMIT;
