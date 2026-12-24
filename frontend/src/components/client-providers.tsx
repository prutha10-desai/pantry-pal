'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { apiRequest } from '@/lib/api'

export type User = {
  id: string
  username: string
  email: string
  phone?: string
  location?: string
}

type SessionValue = {
  user: User | null
  token: string | null
  ready: boolean
  error: string
  login: (token: string, user: User) => void
  logout: () => void
  updateUser: (user: User) => void
}

type PantryValue = {
  quantities: Record<string, number>
  updateQuantity: (key: string, value: number) => void
  changeQuantity: (key: string, delta: number) => void
  removeQuantity: (key: string) => void
}

const SessionContext = createContext<SessionValue | null>(null)
const PantryContext = createContext<PantryValue | null>(null)

function setTokenCookie(token: string) {
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `pp_token=${encodeURIComponent(token)}; Path=/; Max-Age=604800; SameSite=Lax${secure}`
}

function clearTokenCookie() {
  document.cookie = 'pp_token=; Path=/; Max-Age=0; SameSite=Lax'
}

export function useSession() {
  const value = useContext(SessionContext)
  if (!value) throw new Error('useSession must be used within ClientProviders')
  return value
}

export function usePantry() {
  const value = useContext(PantryContext)
  if (!value) throw new Error('usePantry must be used within ClientProviders')
  return value
}

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')
  const [quantities, setQuantities] = useState<Record<string, number>>({})

  const logout = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    clearTokenCookie()
    setToken(null)
    setUser(null)
    if (pathname !== '/login' && pathname !== '/signup') router.replace('/login')
  }, [pathname, router])

  const login = useCallback((newToken: string, newUser: User) => {
    localStorage.setItem('token', newToken)
    localStorage.setItem('user', JSON.stringify(newUser))
    setTokenCookie(newToken)
    setToken(newToken)
    setUser(newUser)
    setError('')
  }, [])

  const updateUser = useCallback((updatedUser: User) => {
    setUser(updatedUser)
    localStorage.setItem('user', JSON.stringify(updatedUser))
  }, [])

  useEffect(() => {
    let active = true
    const loadSession = async () => {
      const savedToken = localStorage.getItem('token')
      if (!savedToken) {
        setReady(true)
        return
      }

      setTokenCookie(savedToken)
      setToken(savedToken)
      try {
        const response = await apiRequest<{ user: User }>('/auth/profile', {}, savedToken)
        if (active) {
          setUser(response.user)
          localStorage.setItem('user', JSON.stringify(response.user))
        }
      } catch (sessionError) {
        const status = (sessionError as { status?: number }).status
        if (status === 401 || status === 403) {
          localStorage.removeItem('token')
          localStorage.removeItem('user')
          clearTokenCookie()
          if (active) {
            setToken(null)
            setUser(null)
          }
        } else if (active) {
          setError('Could not verify your session. Check your connection and try again.')
        }
      } finally {
        if (active) setReady(true)
      }
    }
    void loadSession()
    return () => { active = false }
  }, [])

  useEffect(() => {
    try {
      const stored = localStorage.getItem('pantryQuantities')
      if (stored) {
        const parsed = JSON.parse(stored) as Record<string, number>
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          setQuantities(parsed)
        }
      }
    } catch {
      localStorage.removeItem('pantryQuantities')
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('pantryQuantities', JSON.stringify(quantities))
  }, [quantities])

  useEffect(() => {
    if (!ready || token || !['/dashboard', '/pantry', '/recipes', '/saved', '/about'].includes(pathname)) return
    router.replace('/login')
  }, [pathname, ready, router, token])

  const updateQuantity = useCallback((key: string, value: number) => {
    setQuantities((current) => ({ ...current, [key]: Math.max(0, value) }))
  }, [])

  const changeQuantity = useCallback((key: string, delta: number) => {
    setQuantities((current) => ({
      ...current,
      [key]: Math.max(0, (current[key] || 0) + delta),
    }))
  }, [])

  const removeQuantity = useCallback((key: string) => {
    setQuantities((current) => {
      const next = { ...current }
      delete next[key]
      return next
    })
  }, [])

  const sessionValue = useMemo(
    () => ({ user, token, ready, error, login, logout, updateUser }),
    [user, token, ready, error, login, logout, updateUser],
  )
  const pantryValue = useMemo(
    () => ({ quantities, updateQuantity, changeQuantity, removeQuantity }),
    [quantities, updateQuantity, changeQuantity, removeQuantity],
  )

  return (
    <SessionContext.Provider value={sessionValue}>
      <PantryContext.Provider value={pantryValue}>{children}</PantryContext.Provider>
    </SessionContext.Provider>
  )
}
