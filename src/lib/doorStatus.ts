import type { Review } from '../types/review'
import { isDayUnlocked } from './calendar'

export type DoorStatus = 'closed' | 'open' | 'rated'

export function getDoorStatus(
  day: number,
  review: Review | null,
  today: Date = new Date(),
): DoorStatus {
  if (review) return 'rated'
  return isDayUnlocked(day, today) ? 'open' : 'closed'
}
