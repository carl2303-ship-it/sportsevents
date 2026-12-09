'use client'

import { useState } from 'react'
import { useStoreCart } from '@/components/store/cart-context'
import { QuantityStepper } from '@/components/store/quantity-stepper'
import type { BoostProduct } from '@/lib/boost-store/types'

export function AddToCartButton({
  product,
  label,
  addedLabel,
  quantityLabel,
  decreaseLabel,
  increaseLabel,
  showQuantity = true,
  compact = false,
}: {
  product: BoostProduct
  label: string
  addedLabel: string
  quantityLabel: string
  decreaseLabel: string
  increaseLabel: string
  showQuantity?: boolean
  compact?: boolean
}) {
  const { addItem } = useStoreCart()
  const [flash, setFlash] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const soldOut = !product.is_digital && product.stock === 0
  const maxQty =
    !product.is_digital && product.stock > 0
      ? Math.min(99, product.stock)
      : 99

  return (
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
        disabled={soldOut}
        onClick={() => {
          addItem({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            image: product.image_url || undefined,
            type: product.is_digital ? 'digital' : 'physical',
            category: product.category?.slug || undefined,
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
  )
}
