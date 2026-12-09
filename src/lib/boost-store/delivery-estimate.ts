import type { BoostProduct } from '@/lib/boost-store/types'

export type DeliveryEstimateCopy = {
  deliveryDigital: string
  deliveryPickup: string
  deliveryPt: string
  deliveryEs: string
  deliveryEu: string
  deliveryNote: string
}

export type DeliveryEstimateRow = {
  label: string
  detail: string
}

/** Indicative delivery lines for PDP (mirrors checkout shipping zones). */
export function deliveryEstimateForProduct(
  product: BoostProduct,
  copy: DeliveryEstimateCopy
): DeliveryEstimateRow[] {
  if (product.is_digital) {
    return [{ label: copy.deliveryDigital, detail: copy.deliveryNote }]
  }
  return [
    { label: copy.deliveryPickup, detail: copy.deliveryNote },
    { label: copy.deliveryPt, detail: copy.deliveryNote },
    { label: copy.deliveryEs, detail: copy.deliveryNote },
    { label: copy.deliveryEu, detail: copy.deliveryNote },
  ]
}
