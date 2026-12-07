import type { Review } from '../types/review'

export function emptyReview(): Review {
  return {
    taste: 0,
    scent: 0,
    christmasFeeling: false,
    wouldBuyAgain: false,
    accurateName: false,
    comment: '',
    updatedAt: '',
  }
}
