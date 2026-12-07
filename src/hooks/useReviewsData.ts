import { useEffect, useState } from 'react'
import bundledReviewsData from '../data/reviews.json'
import { fetchReviewsData, writeReviewsData } from '../lib/github/contentsApi'
import { GithubApiError } from '../lib/github/GithubApiError'
import { clearPendingEdit, loadPendingEdits, savePendingEdit } from '../lib/pendingEdits'
import type { Review } from '../types/review'
import type { ReviewsData } from '../types/reviewsData'
import type { SaveStatus } from '../types/saveStatus'

function applyPendingEdits(remote: ReviewsData, pending: Record<number, Review>): ReviewsData {
  if (Object.keys(pending).length === 0) return remote
  return {
    ...remote,
    days: remote.days.map((day) => {
      const pendingReview = pending[day.day]
      if (!pendingReview) return day
      const remoteUpdatedAt = day.review?.updatedAt ?? ''
      return pendingReview.updatedAt > remoteUpdatedAt ? { ...day, review: pendingReview } : day
    }),
  }
}

// Jeder Schreibvorgang holt sich selbst die neueste Version + sha, statt sich auf
// möglicherweise veralteten Local-State zu verlassen - sonst könnte ein Save mit
// stale Daten andere, zwischenzeitlich über GitHub gespeicherte Tage überschreiben.
async function writeDayReview(token: string, day: number, review: Review, retry = true): Promise<void> {
  const { data: remote, sha } = await fetchReviewsData(token)
  const dayEntry = remote.days.find((d) => d.day === day)
  const nextData: ReviewsData = {
    meta: { ...remote.meta, updatedAt: new Date().toISOString() },
    days: remote.days.map((d) => (d.day === day ? { ...d, review } : d)),
  }
  try {
    await writeReviewsData(token, nextData, sha, `Tag ${day}: ${dayEntry?.teaName ?? ''} bewertet`)
  } catch (error) {
    if (retry && error instanceof GithubApiError && error.status === 409) {
      await writeDayReview(token, day, review, false)
      return
    }
    throw error
  }
}

export function useReviewsData(token: string | null) {
  const [data, setData] = useState<ReviewsData>(() =>
    applyPendingEdits(bundledReviewsData as ReviewsData, loadPendingEdits()),
  )
  const [loading, setLoading] = useState(true)
  const [saveStatus, setSaveStatus] = useState<Record<number, SaveStatus>>({})

  async function flush(day: number, review: Review) {
    if (!token) return
    setSaveStatus((prev) => ({ ...prev, [day]: 'saving' }))
    try {
      await writeDayReview(token, day, review)
      clearPendingEdit(day)
      setSaveStatus((prev) => ({ ...prev, [day]: 'idle' }))
    } catch {
      setSaveStatus((prev) => ({ ...prev, [day]: 'error' }))
    }
  }

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const { data: remote } = await fetchReviewsData(token)
        if (cancelled) return
        setData(applyPendingEdits(remote, loadPendingEdits()))
      } catch {
        // Gebündelte Daten bleiben als Fallback sichtbar, z. B. offline oder beim allerersten Laden.
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!token) return
    for (const [dayString, review] of Object.entries(loadPendingEdits())) {
      void flush(Number(dayString), review)
    }
  }, [token])

  function saveReview(day: number, review: Review) {
    setData((prev) => ({
      ...prev,
      days: prev.days.map((d) => (d.day === day ? { ...d, review } : d)),
    }))
    savePendingEdit(day, review)
    void flush(day, review)
  }

  return { data, loading, saveReview, saveStatus, canSave: token !== null }
}
