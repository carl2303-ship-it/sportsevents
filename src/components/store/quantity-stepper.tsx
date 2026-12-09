'use client'

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  decreaseLabel,
  increaseLabel,
  className = '',
  size = 'md',
}: {
  value: number
  onChange: (next: number) => void
  min?: number
  max?: number
  decreaseLabel: string
  increaseLabel: string
  className?: string
  size?: 'sm' | 'md'
}) {
  const compact = size === 'sm'
  return (
    <div
      className={`inline-flex items-center rounded-xl border border-slate-200 bg-white ${className}`}
      role="group"
      aria-label="quantity"
    >
      <button
        type="button"
        aria-label={decreaseLabel}
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className={`font-bold text-p1-ink transition hover:bg-p1-bg disabled:cursor-not-allowed disabled:opacity-30 ${
          compact ? 'px-2.5 py-1.5 text-sm' : 'px-3 py-2 text-base'
        }`}
      >
        −
      </button>
      <span
        className={`min-w-[2rem] text-center font-bold tabular-nums text-p1-ink ${
          compact ? 'text-sm' : 'text-base'
        }`}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        aria-label={increaseLabel}
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className={`font-bold text-p1-ink transition hover:bg-p1-bg disabled:cursor-not-allowed disabled:opacity-30 ${
          compact ? 'px-2.5 py-1.5 text-sm' : 'px-3 py-2 text-base'
        }`}
      >
        +
      </button>
    </div>
  )
}
