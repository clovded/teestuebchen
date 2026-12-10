import type { Day } from '../types/day'
import { getDoorStatus } from '../lib/doorStatus'
import type { SaveStatus } from '../types/saveStatus'
import { DoorTile } from './DoorTile'

interface CalendarGridProps {
  days: Day[]
  saveStatus: Record<number, SaveStatus>
  onOpenDay: (day: number) => void
}

export function CalendarGrid({ days, saveStatus, onOpenDay }: CalendarGridProps) {
  return (
    <div className="gap-1.5 grid grid-cols-4">
      {days.map((day) => (
        <DoorTile
          key={day.day}
          day={day}
          status={getDoorStatus(day.day, day.review)}
          saveStatus={saveStatus[day.day]}
          onOpen={onOpenDay}
        />
      ))}
    </div>
  )
}
