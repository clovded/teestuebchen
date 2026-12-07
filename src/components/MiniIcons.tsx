import type { Review } from '../types/review'

const ICONS = [
  { key: 'christmasFeeling', emoji: '🎄', label: 'Weihnachtsgefühl' },
  { key: 'wouldBuyAgain', emoji: '🛒', label: 'Nochmal kaufen' },
  { key: 'accurateName', emoji: '🏷️', label: 'Akkurater Name' },
] as const

export function MiniIcons({ review }: { review: Review }) {
  return (
    <div className="flex gap-1">
      {ICONS.map(({ key, emoji, label }) => (
        <span key={key} title={label} className={review[key] ? '' : 'opacity-30 grayscale'}>
          {emoji}
        </span>
      ))}
    </div>
  )
}
