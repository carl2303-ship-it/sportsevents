'use client'

import Image from 'next/image'
import { useState } from 'react'

export function ProductGallery({
  images,
  alt,
}: {
  images: string[]
  alt: string
}) {
  const list = images.length > 0 ? images : []
  const [active, setActive] = useState(0)
  const current = list[active] || list[0]

  if (!current) {
    return (
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-p1-red/15 via-p1-bg to-p1-red-deep/10" />
    )
  }

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-slate-200 bg-white">
        <Image
          src={current}
          alt={alt}
          fill
          priority
          className="object-cover object-center"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
      {list.length > 1 ? (
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
          {list.slice(0, 8).map((url, index) => (
            <button
              key={`${url}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              className={`relative aspect-[4/5] overflow-hidden rounded-xl border-2 transition ${
                index === active
                  ? 'border-p1-red'
                  : 'border-slate-200 hover:border-p1-red/35'
              }`}
            >
              <Image
                src={url}
                alt={`${alt} ${index + 1}`}
                fill
                className="object-cover object-center"
                sizes="96px"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
