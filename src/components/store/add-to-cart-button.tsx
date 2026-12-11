'use client'

import { useState } from 'react'
import { useStoreCart } from '@/components/store/cart-context'
import { QuantityStepper } from '@/components/store/quantity-stepper'
import {
  cartItemDisplayName,
  cartLineIdForVariant,
  productVariantSku,
  type BoostProduct,
} from '@/lib/boost-store/types'

export function AddToCartButton({
  product,
  label,
  addedLabel,
  quantityLabel,
  decreaseLabel,
  increaseLabel,
  showQuantity = true,
  compact = false,
  color,
  size,
  disabled = false,
  requireVariantHint,
}: {
  product: BoostProduct
  label: string
  addedLabel: string
  quantityLabel: string
  decreaseLabel: string
  increaseLabel: string
  showQuantity?: boolean
  compact?: boolean
  /** Selected color name from PDP picker (optional). */
  color?: string | null
  /** Selected size label from PDP picker (optional). */
  size?: string | null
  /** Extra disable (e.g. color/size not chosen yet). */
  disabled?: boolean
  /** Shown when variants are required but not selected. */
  requireVariantHint?: string
}) {
  const { addItem } = useStoreCart()
  const [flash, setFlash] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const soldOut = !product.is_digital && product.stock === 0
  const blocked = soldOut || disabled
  const maxQty =
    !product.is_digital && product.stock > 0
      ? Math.min(99, product.stock)
      : 99

  return (
    <div className="space-y-2">
      <div
        className={`flex ${compact ? 'flex-row flex-wrap items-center gap-2' : 'flex-wrap items-center gap-3'}`}
      >
        {showQuantity ? (
          <div className="inline-flex items-center gap-2">
            <span className="sr-only">{quantityLabel}</span>
            <QuantityStepper
              value={quantity}
              onChange={setQuantity}
              min={1}
              max={maxQty}
              decreaseLabel={decreaseLabel}
              increaseLabel={increaseLabel}
              size={compact ? 'sm' : 'md'}
            />
          </div>
        ) : null}
        <button
          type="button"
          disabled={blocked}
          onClick={() => {
            const colorName = color?.trim() || undefined
            const sizeLabel = size?.trim() || undefined
            addItem({
              id: cartLineIdForVariant(product.id, colorName, sizeLabel),
              productId: product.id,
              name: cartItemDisplayName(product.name, colorName, sizeLabel),
              price: Number(product.price),
              image: product.image_url || undefined,
              type: product.is_digital ? 'digital' : 'physical',
              category: product.category?.slug || undefined,
              color: colorName,
              size: sizeLabel,
              sku: productVariantSku(product.id, colorName, sizeLabel),
              quantity,
            })
            setFlash(true)
            setQuantity(1)
            window.setTimeout(() => setFlash(false), 1600)
          }}
          className={`inline-flex items-center justify-center rounded-xl bg-p1-red font-bold text-white transition hover:bg-p1-red-deep disabled:cursor-not-allowed disabled:opacity-40 ${
            compact ? 'px-4 py-2.5 text-sm' : 'px-6 py-3 text-sm'
          }`}
        >
          {flash ? addedLabel : label}
        </button>
      </div>
      {disabled && requireVariantHint ? (
        <p className="text-xs font-medium text-p1-red-deep">{requireVariantHint}</p>
      ) : null}
    </div>
  )
}
