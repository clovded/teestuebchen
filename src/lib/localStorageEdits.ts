import type { Review } from '../types/review'

const STORAGE_KEY = 'teestuebchen-pending-edits'

type LocalStorageEdits = Record<number, Review>

export function loadLocalStorageEdits(): LocalStorageEdits {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return {}
  try {
    return JSON.parse(raw) as LocalStorageEdits
  } catch {
    return {}
  }
}

export function saveLocalStorageEdit(day: number, review: Review): void {
  const edits = loadLocalStorageEdits()
  edits[day] = review
  localStorage.setItem(STORAGE_KEY, JSON.stringify(edits))
}

export function clearLocalStorageEdit(day: number): void {
  const edits = loadLocalStorageEdits()
  delete edits[day]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(edits))
}
