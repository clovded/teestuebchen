import type { Review } from '../types/review'

export function overallRating(review: Review): number {
  return (review.taste + review.scent) / 2
}
