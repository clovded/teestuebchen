import { useEffect, useState } from 'react'
import bundledReviewsData from '../data/reviews.json'
import { fetchFromRepo, writeToRepo } from '../lib/github/contentsApi'
import { GithubApiError } from '../lib/github/GithubApiError'
import { clearLocalStorageEdit, loadLocalStorageEdits, saveLocalStorageEdit } from '../lib/localStorageEdits'
import type { Review } from '../types/review'
import type { ReviewsData } from '../types/reviewsData'
import type { SaveStatus } from '../types/saveStatus'

function applyLocalStorageEdits(repo: ReviewsData, localStorageEdits: Record<number, Review>): ReviewsData {
  if (Object.keys(localStorageEdits).length === 0) return repo

  return {
    ...repo,
    days: repo.days.map((day) => {
      const localReview = localStorageEdits[day.day]
      if (!localReview) return day
      const repoUpdatedAt = day.review?.updatedAt ?? ''
      return localReview.updatedAt > repoUpdatedAt ? { ...day, review: localReview } : day
    }),
  }
}

async function writeReviewToRepo(token: string, day: number, review: Review, retry = true): Promise<void> {
  const { data: repo, sha } = await fetchFromRepo(token)
  const dayEntry = repo.days.find((d) => d.day === day)
  const nextData: ReviewsData = {
    meta: { ...repo.meta, updatedAt: new Date().toISOString() },
    days: repo.days.map((d) => (d.day === day ? { ...d, review } : d)),
  }
  try {
    await writeToRepo(token, nextData, sha, `day ${day}: ${dayEntry?.teaName ?? ''} rated`)
  } catch (error) {
    if (retry && error instanceof GithubApiError && error.status === 409) {
      await writeReviewToRepo(token, day, review, false)
      return
    }
    throw error
  }
}

export function useReviewsData(token: string | null) {
  const [data, setData] = useState<ReviewsData>(() =>
    applyLocalStorageEdits(bundledReviewsData as ReviewsData, loadLocalStorageEdits()),
  )
  const [loading, setLoading] = useState(true)
  const [saveStatus, setSaveStatus] = useState<Record<number, SaveStatus>>({})

  async function flush(day: number, review: Review) {
    if (!token) return
    setSaveStatus((prev) => ({ ...prev, [day]: 'saving' }))
    try {
      await writeReviewToRepo(token, day, review)
      clearLocalStorageEdit(day)
      setSaveStatus((prev) => ({ ...prev, [day]: 'idle' }))
    } catch {
      setSaveStatus((prev) => ({ ...prev, [day]: 'error' }))
    }
  }

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const { data: repo } = await fetchFromRepo(token)
        if (cancelled) return
        setData(applyLocalStorageEdits(repo, loadLocalStorageEdits()))
      } catch {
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
    for (const [dayString, review] of Object.entries(loadLocalStorageEdits())) {
      void flush(Number(dayString), review)
    }
  }, [token])

  function saveReview(day: number, review: Review) {
    setData((prev) => ({
      ...prev,
      days: prev.days.map((d) => (d.day === day ? { ...d, review } : d)),
    }))
    saveLocalStorageEdit(day, review)
    void flush(day, review)
  }

  return { data, loading, saveReview, saveStatus, canSave: token !== null }
}
