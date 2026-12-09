/** Store catalog UUID for PADEL ONE Tour (App Gestão Torneios). */
export const TOUR_STORE_PRODUCT_ID =
  'e854bc16-1ea7-4306-9dac-b53145b3999d'

export function isTourStoreProduct(productId: string | null | undefined): boolean {
  return String(productId || '') === TOUR_STORE_PRODUCT_ID
}
