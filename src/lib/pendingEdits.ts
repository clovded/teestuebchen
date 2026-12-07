import type { Review } from '../types/review'

const STORAGE_KEY = 'teestuebchen-pending-edits'

type PendingEdits = Record<number, Review>

export function loadPendingEdits(): PendingEdits {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return {}
  try {
    return JSON.parse(raw) as PendingEdits
  } catch {
    return {}
  }
}

export function savePendingEdit(day: number, review: Review): void {
  const edits = loadPendingEdits()
  edits[day] = review
  localStorage.setItem(STORAGE_KEY, JSON.stringify(edits))
}

export function clearPendingEdit(day: number): void {
  const edits = loadPendingEdits()
  delete edits[day]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(edits))
}
