import { useId, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { emptyReview } from '../lib/emptyReview'
import type { Review } from '../types/review'
import { StarRating } from './StarRating'
import { YesNoToggle } from './YesNoToggle'

interface DayDetailProps {
  day: number
  teaName: string
  ingredients: string[]
  initialReview: Review | null
  canSave: boolean
  onRequestToken: () => void
  onSave: (review: Review) => void
  onClose: () => void
}

export function DayDetail({
  day,
  teaName,
  ingredients,
  initialReview,
  canSave,
  onRequestToken,
  onSave,
  onClose,
}: DayDetailProps) {
  const [review, setReview] = useState<Review>(initialReview ?? emptyReview())
  const commentId = useId()

  function handleSave() {
    onSave({ ...review, updatedAt: new Date().toISOString() })
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Türchen {day} · {teaName}
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-wrap gap-1.5">
          {ingredients.map((ingredient) => (
            <Badge key={ingredient} variant="secondary">
              {ingredient}
            </Badge>
          ))}
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label>Geschmack</Label>
            <StarRating label="Geschmack" value={review.taste} onChange={(taste) => setReview({ ...review, taste })} />
          </div>

          <div className="space-y-1.5">
            <Label>Duft</Label>
            <StarRating label="Duft" value={review.scent} onChange={(scent) => setReview({ ...review, scent })} />
          </div>

          <div className="space-y-2">
            <YesNoToggle
              label="Fühlst du die Weihnachtsstimmung?"
              value={review.christmasFeeling}
              onChange={(christmasFeeling) => setReview({ ...review, christmasFeeling })}
            />
            <YesNoToggle
              label="Würdest du die Sorte nochmal kaufen?"
              value={review.wouldBuyAgain}
              onChange={(wouldBuyAgain) => setReview({ ...review, wouldBuyAgain })}
            />
            <YesNoToggle
              label="Findest du den Teenamen akkurat?"
              value={review.accurateName}
              onChange={(accurateName) => setReview({ ...review, accurateName })}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor={commentId}>Kommentar (optional)</Label>
            <Textarea
              id={commentId}
              value={review.comment}
              onChange={(e) => setReview({ ...review, comment: e.target.value })}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>
            Abbrechen
          </Button>
          {canSave ? (
            <Button onClick={handleSave}>Speichern</Button>
          ) : (
            <Button variant="outline" onClick={onRequestToken}>
              Token eingeben zum Speichern
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
