import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'

const STAR_VALUES = [1, 2, 3, 4, 5]

interface StarRatingProps {
  label: string
  value: number
  onChange?: (value: number) => void
}

export function StarRating({ label, value, onChange }: StarRatingProps) {
  return (
    <div className="flex items-center gap-2">
      <div role="group" aria-label={label} className="flex gap-1 text-2xl">
        {STAR_VALUES.map((star) => (
          <button
            key={star}
            type="button"
            disabled={!onChange}
            onClick={() => onChange?.(star)}
            aria-label={`${star} Stern${star > 1 ? 'e' : ''}`}
            className={star <= value ? 'text-amber-500' : 'text-muted-foreground'}
          >
            ★
          </button>
        ))}
      </div>
      <Button
        type="button"
        variant="ghost"
        size="xs"
        disabled={!onChange || value === 0}
        onClick={() => onChange?.(0)}
      >
        <RotateCcw />
        Zurücksetzen
      </Button>
    </div>
  )
}
