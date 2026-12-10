/** sessionStorage key for tournament / QR promo codes (`?promo=`). */
export const STORE_PROMO_STORAGE_KEY = 'se-store-promo'

/** Max length for a Stripe Promotion Code string we accept from the URL. */
export const STORE_PROMO_MAX_LEN = 64

/**
 * Normalize a promo code from `?promo=` / form input.
 * Stripe codes are case-sensitive in the API; we store uppercase for consistency
 * with the generator script (which creates uppercase codes).
 */
export function normalizeStorePromoCode(raw: string | null | undefined): string | null {
  if (!raw) return null
  const code = String(raw).trim().toUpperCase()
  if (!code || code.length > STORE_PROMO_MAX_LEN) return null
  // Allow letters, digits, underscore, hyphen only
  if (!/^[A-Z0-9_-]+$/.test(code)) return null
  return code
}

export function readStoredPromoCode(): string | null {
  if (typeof window === 'undefined') return null
  try {
    return normalizeStorePromoCode(sessionStorage.getItem(STORE_PROMO_STORAGE_KEY))
  } catch {
    return null
  }
}

export function writeStoredPromoCode(code: string | null): void {
  if (typeof window === 'undefined') return
  try {
    if (!code) {
      sessionStorage.removeItem(STORE_PROMO_STORAGE_KEY)
      return
    }
    const normalized = normalizeStorePromoCode(code)
    if (!normalized) return
    sessionStorage.setItem(STORE_PROMO_STORAGE_KEY, normalized)
  } catch {
    // private mode / quota — ignore
  }
}

export function clearStoredPromoCode(): void {
  writeStoredPromoCode(null)
}
