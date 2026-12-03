import React, { useState } from 'react'
import axios from 'axios'
import { Eye, EyeOff, AlertCircle, Milk, Flame, ArrowRight } from 'lucide-react'
import { getApiBase } from '../apiBase'
import AuthLayout, { SocialButtons, PasswordToggle } from './AuthLayout'
import { Button, Input, Accent, Sticker, Notice } from './ui'

const API_BASE = getApiBase()

function LoginPanel() {
  return (
    <>
      <p className="mono-label text-saffron">Welcome back</p>
      <h2 className="headline mt-5 text-[clamp(44px,5vw,72px)] text-cream">
        Your kitchen <Accent className="text-saffron">missed you.</Accent>
      </h2>
      <p className="mt-5 max-w-sm text-cream/85">
        Pick up where you left off: your pantry, your cookbook and the chef are waiting.
      </p>
      <div className="relative mt-auto h-48" aria-hidden="true">
        <span className="absolute left-0 top-4 inline-flex rotate-[-6deg] items-center gap-2.5 rounded-full border-2 border-ink bg-blush py-1.5 pl-1.5 pr-5 font-semibold text-ink shadow-hard-saffron">
          <Sticker icon={Milk} tone="bg-paper" size="sm" />
          Greek yogurt · Tomorrow
        </span>
        <span className="absolute bottom-4 right-0 inline-flex rotate-[5deg] items-center gap-2.5 rounded-full border-2 border-ink bg-saffron py-1.5 pl-1.5 pr-5 font-semibold text-ink shadow-hard-blush">
          <Sticker icon={Flame} tone="bg-paper" size="sm" />
          Cook tonight
        </span>
      </div>
    </>
  )
}

export default function Login({ onLoginSuccess, onSwitchToRegister, onBackHome }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await axios.post(`${API_BASE}/auth/login`, {
        email,
        password
      })

      localStorage.setItem('token', response.data.token)
      localStorage.setItem('user', JSON.stringify(response.data.user))
      onLoginSuccess(response.data.user)
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      panel={<LoginPanel />}
      panelTone="bg-ink"
      footerVariant="tomato"
      onBackHome={onBackHome}
      onLogin={() => window.scrollTo({ top: 0 })}
      onSignup={onSwitchToRegister}
    >
      <div className="mx-auto w-full max-w-md">
        <h1 className="headline text-[clamp(44px,6vw,64px)]">
          Welcome <Accent>back.</Accent>
        </h1>
        <p className="mt-3 text-muted">Log in to your Pantry Pal account.</p>

        {error && (
          <Notice icon={AlertCircle} className="mt-6">{error}</Notice>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <Input
            label="Email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
          />

          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Your password"
            trailing={
              <PasswordToggle
                shown={showPassword}
                onToggle={() => setShowPassword(!showPassword)}
                icons={[Eye, EyeOff]}
              />
            }
          />

          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 font-medium">
              <input type="checkbox" className="h-5 w-5 cursor-pointer rounded border-2 border-ink accent-ink" />
              Remember me
            </label>
            <a href="#" className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4 hover:text-tomato">
              Forgot password?
            </a>
          </div>

          <Button type="submit" size="lg" disabled={loading} className="w-full">
            {loading ? 'Logging in...' : 'Log in'}
            {!loading && <ArrowRight strokeWidth={1.75} className="h-5 w-5" aria-hidden="true" />}
          </Button>

          <SocialButtons />

          <p className="pt-2 text-center text-sm text-muted">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={onSwitchToRegister}
              className="inline-flex min-h-[44px] items-center font-semibold text-ink underline underline-offset-4 hover:text-tomato"
            >
              Sign up now
            </button>
          </p>
        </form>
      </div>
    </AuthLayout>
  )
}
