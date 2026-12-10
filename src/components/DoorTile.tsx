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
      <div className="flex justify-center items-center bg-muted rounded-xl aspect-square font-number text-muted-foreground">
        {day.day}
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => onOpen(day.day)}
      className="relative border rounded-xl w-full aspect-square overflow-hidden"
    >
      <img src={teaImageSrc(day.day)} alt="" className="w-full h-full object-cover scale-200" />
      <span className="top-1 right-1 absolute bg-background/80 px-1.5 py-0.5 rounded-full font-number text-muted-foreground text-xs">
        {day.day}
      </span>
      {saveStatus === 'error' && (
        <span
          title="Fehler beim Speichern - bitte Türchen erneut öffnen und speichern"
          className="top-1 left-1 absolute bg-destructive rounded-full w-2 h-2"
        />
      )}
    </button>
  )
}
