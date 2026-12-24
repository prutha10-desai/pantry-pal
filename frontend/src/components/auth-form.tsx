'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FormEvent, useEffect, useRef, useState } from 'react'
import { useSession, type User } from '@/components/client-providers'
import { Button, Logo } from '@/components/ui'
import { apiRequest } from '@/lib/api'

type AuthResponse = {
  token: string
  user: User
}

export default function AuthForm({ mode }: { mode: 'login' | 'signup' }) {
  const isSignup = mode === 'signup'
  const router = useRouter()
  const { login, ready, token, user } = useSession()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const hasSubmitted = useRef(false)

  useEffect(() => {
    if (!ready || !token || !user || hasSubmitted.current) return
    const requestedPath = new URLSearchParams(window.location.search).get('next')
    const safePath = requestedPath && requestedPath.startsWith('/') && !requestedPath.startsWith('//')
      ? requestedPath
      : '/dashboard'
    router.replace(safePath)
  }, [ready, router, token, user])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    if (isSignup && password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)
    hasSubmitted.current = true
    try {
      const body = isSignup
        ? { username, email, password, confirmPassword }
        : { email, password }
      const response = await apiRequest<AuthResponse>(
        isSignup ? '/auth/register' : '/auth/login',
        { method: 'POST', body: JSON.stringify(body) },
      )
      login(response.token, response.user)
      const requestedPath = new URLSearchParams(window.location.search).get('next')
      const safePath = requestedPath && requestedPath.startsWith('/') && !requestedPath.startsWith('//')
        ? requestedPath
        : '/dashboard'
      router.replace(safePath)
    } catch (authError) {
      setError(authError instanceof Error ? authError.message : 'Could not complete your request.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-cream px-4 py-6 sm:grid sm:place-items-center">
      <div className="mx-auto mb-4 flex max-w-4xl sm:mb-5">
        <Logo />
      </div>
      <section className="card-surface mx-auto grid max-w-4xl overflow-hidden sm:grid-cols-2">
        <div className="flex min-h-[330px] flex-col bg-deep p-7 text-creamtext sm:min-h-[560px] sm:p-10">
          <span className="chip w-fit bg-butter text-deep">{isSignup ? 'Join Pantry Pal' : 'Welcome back'}</span>
          <h1 className="mt-5 text-[clamp(2.5rem,5vw,4.5rem)]">
            {isSignup ? <>Your pantry, <span className="text-butter">but smarter.</span></> : <>Your kitchen <span className="text-butter">missed you.</span></>}
          </h1>
          <p className="mt-5 max-w-sm leading-relaxed text-creamtext/85">
            {isSignup
              ? 'Free to start. Bring your shelves, we’ll bring the recipes.'
              : 'Pick up where you left off: your pantry, your cookbook and the chef are waiting.'}
          </p>
          <div className="mt-auto hidden pt-10 sm:block">
            <span className="inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-[var(--line)] bg-card px-4 py-2 font-bold text-ink shadow-soft">🥛 Greek yogurt · Tomorrow</span>
            <span className="ml-8 mt-4 inline-flex rotate-2 items-center gap-2 rounded-full border-2 border-[var(--line)] bg-butter px-4 py-2 font-bold text-deep shadow-soft">🔥 Cook tonight</span>
          </div>
        </div>

        <div className="flex items-center px-6 py-8 sm:px-10">
          <div className="mx-auto w-full max-w-md">
            <Link href="/" className="mb-5 inline-flex min-h-11 items-center font-bold underline underline-offset-4">← Back to home</Link>
            <h2 className="text-4xl">{isSignup ? 'Create account.' : 'Welcome back.'}</h2>
            <p className="mt-2 text-muted">{isSignup ? 'It takes less than a minute.' : 'Log in to your Pantry Pal account.'}</p>

            {error && <div role="alert" className="mt-5 rounded-2xl border-2 border-tomato bg-sunlit p-3 font-bold text-ink">{error}</div>}

            <form onSubmit={submit} className="mt-6 space-y-4">
              {isSignup && (
                <label className="block space-y-1.5 text-sm font-bold">
                  Name
                  <input className="input-field" autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} required minLength={3} placeholder="What should we call you?" />
                </label>
              )}
              <label className="block space-y-1.5 text-sm font-bold">
                Email
                <input className="input-field" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required placeholder="you@example.com" />
              </label>
              <label className="block space-y-1.5 text-sm font-bold">
                Password
                <input className="input-field" type="password" autoComplete={isSignup ? 'new-password' : 'current-password'} value={password} onChange={(event) => setPassword(event.target.value)} required minLength={6} placeholder={isSignup ? 'Create a password' : 'Your password'} />
              </label>
              {isSignup && (
                <label className="block space-y-1.5 text-sm font-bold">
                  Confirm password
                  <input className="input-field" type="password" autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required minLength={6} placeholder="Type it again" />
                </label>
              )}
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (isSignup ? 'Creating account…' : 'Logging in…') : (isSignup ? 'Sign up →' : 'Log in →')}
              </Button>
            </form>

            <p className="mt-5 text-center text-sm text-muted">
              {isSignup ? 'Already have an account?' : 'Don’t have an account?'}{' '}
              <Link className="font-extrabold text-ink underline underline-offset-4" href={isSignup ? '/login' : '/signup'}>
                {isSignup ? 'Log in' : 'Sign up now'}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
