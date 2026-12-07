import type { ReviewsData } from '../../types/reviewsData'
import { decodeBase64Utf8, encodeBase64Utf8 } from './base64'
import { GITHUB_BRANCH, GITHUB_OWNER, GITHUB_REPO, REVIEWS_DATA_PATH } from './config'
import { GithubApiError } from './GithubApiError'

const CONTENTS_URL = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${REVIEWS_DATA_PATH}`

interface FetchedReviewsData {
  data: ReviewsData
  sha: string
}

function authHeaders(token: string | null): HeadersInit {
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function fetchReviewsData(token: string | null): Promise<FetchedReviewsData> {
  const response = await fetch(`${CONTENTS_URL}?ref=${GITHUB_BRANCH}`, {
    headers: { Accept: 'application/vnd.github+json', ...authHeaders(token) },
  })
  if (!response.ok) {
    throw new GithubApiError('GitHub-Daten konnten nicht geladen werden', response.status)
  }
  const json: { content: string; sha: string } = await response.json()
  const data = JSON.parse(decodeBase64Utf8(json.content)) as ReviewsData
  return { data, sha: json.sha }
}

export async function writeReviewsData(
  token: string,
  data: ReviewsData,
  sha: string,
  message: string,
): Promise<void> {
  const response = await fetch(CONTENTS_URL, {
    method: 'PUT',
    headers: {
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
      ...authHeaders(token),
    },
    body: JSON.stringify({
      message,
      content: encodeBase64Utf8(JSON.stringify(data, null, 2) + '\n'),
      sha,
      branch: GITHUB_BRANCH,
    }),
  })
  if (!response.ok) {
    throw new GithubApiError('Speichern fehlgeschlagen', response.status)
  }
}
