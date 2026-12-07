import type { Day } from './day'

export interface ReviewsData {
  meta: {
    year: number
    updatedAt: string
  }
  days: Day[]
}
