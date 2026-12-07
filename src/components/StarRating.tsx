const STAR_VALUES = [1, 2, 3, 4, 5]

interface StarRatingProps {
  label: string
  value: number
  onChange?: (value: number) => void
}

export function StarRating({ label, value, onChange }: StarRatingProps) {
  return (
    <div role="group" aria-label={label} className="flex gap-1 text-2xl">
      {STAR_VALUES.map((star) => (
        <button
          key={star}
          type="button"
          disabled={!onChange}
          // Tippen auf den aktuell höchsten gefüllten Stern setzt explizit auf 0 zurück,
          // damit "0 Sterne" als bewusste Eingabe erreichbar bleibt.
          onClick={() => onChange?.(star === value ? 0 : star)}
          aria-label={`${star} Stern${star > 1 ? 'e' : ''}`}
          className={star <= value ? 'text-amber-500' : 'text-stone-300'}
        >
          ★
        </button>
      ))}
    </div>
  )
}
