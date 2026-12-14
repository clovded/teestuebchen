import type { Review } from './review'

export interface Day {
  day: number
  teaName: string
  image: string
  ingredients: string[]
  review: Review | null
}
