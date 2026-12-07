import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import type { Day } from '../types/day'
import type { DoorStatus } from '../lib/doorStatus'
import { overallRating } from '../lib/rating'
import type { SaveStatus } from '../types/saveStatus'
import { MiniIcons } from './MiniIcons'

interface DoorTileProps {
  day: Day
  status: DoorStatus
  saveStatus?: SaveStatus
  onOpen: (day: number) => void
}

export function DoorTile({ day, status, saveStatus, onOpen }: DoorTileProps) {
  if (status === 'closed') {
    return (
      <div className="flex aspect-square items-center justify-center rounded-xl bg-muted text-muted-foreground">
        {day.day}
      </div>
    )
  }

  if (status === 'open') {
    return (
      <Button
        variant="outline"
        onClick={() => onOpen(day.day)}
        className="aspect-square h-auto w-full min-w-0 flex-col gap-0.5 whitespace-normal"
      >
        <span className="text-xs text-muted-foreground">{day.day}</span>
        <span className="w-full truncate text-xs font-medium">{day.teaName}</span>
        <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
      </Button>
    )
  }

  const review = day.review
  if (!review) return null

  return (
    <button type="button" onClick={() => onOpen(day.day)} className="relative aspect-square w-full text-left">
      <Card size="sm" className="h-full items-center justify-center text-center">
        <CardContent className="flex w-full min-w-0 flex-col items-center gap-0.5 px-1">
          <span className="text-xs text-muted-foreground">{day.day}</span>
          <span className="w-full truncate text-xs font-medium">{day.teaName}</span>
          <span className="text-sm">{overallRating(review).toFixed(1)}</span>
          <MiniIcons review={review} />
        </CardContent>
      </Card>
      {saveStatus === 'error' && (
        <span
          title="Fehler beim Speichern - bitte Türchen erneut öffnen und speichern"
          className="absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive"
        />
      )}
    </button>
  )
}
