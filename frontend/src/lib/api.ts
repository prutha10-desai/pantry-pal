export const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE?.trim().replace(/\/$/, '') ||
  process.env.VITE_API_BASE?.trim().replace(/\/$/, '') ||
  'https://pantry-pal-xeb6.onrender.com/api'

export type ApiError = Error & { status?: number }

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  token?: string | null,
): Promise<T> {
  const headers = new Headers(options.headers)
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }
  if (token) headers.set('Authorization', `Bearer ${token}`)

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    cache: 'no-store',
  })

  const data = await response.json().catch(() => null) as
    | (T & { error?: string })
    | null

  if (!response.ok) {
    const error = new Error(data?.error || `Request failed (${response.status})`) as ApiError
    error.status = response.status
    throw error
  }

  if (data === null) {
    throw new Error('The server returned an empty or invalid response.')
  }
  return data as T
}
