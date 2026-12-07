import { useCallback, useState } from 'react'
import { clearStoredToken, getStoredToken, setStoredToken } from '../lib/github/token'

export function useGithubToken() {
  const [token, setTokenState] = useState<string | null>(() => getStoredToken())

  const setToken = useCallback((value: string) => {
    setStoredToken(value)
    setTokenState(value)
  }, [])

  const clearToken = useCallback(() => {
    clearStoredToken()
    setTokenState(null)
  }, [])

  return { token, setToken, clearToken }
}
