import type { Day } from '../types/day'
import type { DoorStatus } from '../lib/doorStatus'
import type { SaveStatus } from '../types/saveStatus'

function teaImageSrc(day: number) {
  return `${import.meta.env.BASE_URL}teas/${day}.png`
}

interface DoorTileProps {
  day: Day
  status: DoorStatus
  saveStatus?: SaveStatus
  onOpen: (day: number) => void
}

export function DoorTile({ day, status, saveStatus, onOpen }: DoorTileProps) {
  if (status === 'closed') {
    return (
      <div className="flex aspect-square items-center justify-center rounded-xl bg-muted font-number text-muted-foreground">
        {day.day}
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => onOpen(day.day)}
      className="relative aspect-square w-full overflow-hidden rounded-xl border"
    >
      <img src={teaImageSrc(day.day)} alt="" className="h-full w-full scale-200 object-cover" />
      <span className="absolute top-1 right-1 rounded-full bg-background/80 px-1.5 py-0.5 font-number text-xs text-muted-foreground">
        {day.day}
      </span>
      {saveStatus === 'error' && (
        <span
          title="Fehler beim Speichern - bitte Türchen erneut öffnen und speichern"
          className="absolute top-1 left-1 h-2 w-2 rounded-full bg-destructive"
        />
      )}
    </button>
  )
}
