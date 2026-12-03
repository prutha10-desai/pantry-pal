import React, { useState } from 'react'
import axios from 'axios'
import { Eye, EyeOff, AlertCircle, Sparkles, BellRing, MessageCircle, ArrowRight } from 'lucide-react'
import { getApiBase } from '../apiBase'
import AuthLayout, { SocialButtons, PasswordToggle } from './AuthLayout'
import { Button, Input, Accent, Sticker, Notice } from './ui'

const API_BASE = getApiBase()

const BENEFITS = [
  { icon: Sparkles, tone: 'bg-pistachio', text: 'AI recipes from what you have', tilt: '-rotate-3' },
  { icon: BellRing, tone: 'bg-blush', text: 'Expiry alerts before it turns', tilt: 'rotate-2 ml-8' },
  { icon: MessageCircle, tone: 'bg-butter', text: 'Chat with your chef', tilt: '-rotate-1 ml-2' },
]

function SignupPanel() {
  return (
    <>
      <p className="mono-label text-saffron">Join Pantry Pal</p>
      <h2 className="headline mt-5 text-[clamp(44px,5vw,72px)] text-white">
        Your pantry, <Accent className="text-saffron">but smarter.</Accent>
      </h2>
      <p className="mt-5 max-w-sm text-white/85">
        Free to start. Bring your shelves, we’ll bring the recipes.
      </p>
      <ul className="mt-auto flex flex-col items-start gap-4 pt-10" aria-label="What you get">
        {BENEFITS.map(({ icon, tone, text, tilt }) => (
          <li
            key={text}
            className={`inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-paper py-1.5 pl-1.5 pr-5 font-semibold text-ink shadow-hard ${tilt}`}
          >
            <Sticker icon={icon} tone={tone} size="sm" />
            {text}
          </li>
        ))}
      </ul>
    </>
  )
}

export default function Register({ onRegisterSuccess, onSwitchToLogin, onBackHome }) {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)

    try {
      const response = await axios.post(`${API_BASE}/auth/register`, {
        username,
        email,
        password,
        confirmPassword
      })

      // Store token in localStorage
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('user', JSON.stringify(response.data.user))

      onRegisterSuccess(response.data.user)
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      panel={<SignupPanel />}
      panelTone="bg-plum"
      footerVariant="ink"
      onBackHome={onBackHome}
      onLogin={onSwitchToLogin}
      onSignup={() => window.scrollTo({ top: 0 })}
    >
      <div className="mx-auto w-full max-w-md">
        <h1 className="headline text-[clamp(44px,6vw,64px)]">
          Create <Accent>account.</Accent>
        </h1>
        <p className="mt-3 text-muted">It takes less than a minute.</p>

        {error && (
          <Notice icon={AlertCircle} className="mt-6">{error}</Notice>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <Input
            label="Username"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="What should we call you?"
          />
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
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Create a password"
            trailing={
              <PasswordToggle
                shown={showPassword}
                onToggle={() => setShowPassword(!showPassword)}
                icons={[Eye, EyeOff]}
              />
            }
          />
          <Input
            label="Confirm password"
            type={showConfirmPassword ? 'text' : 'password'}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            placeholder="Type it again"
            trailing={
              <PasswordToggle
                shown={showConfirmPassword}
                onToggle={() => setShowConfirmPassword(!showConfirmPassword)}
                icons={[Eye, EyeOff]}
              />
            }
          />

          <Button type="submit" size="lg" disabled={loading} className="w-full">
            {loading ? 'Creating account...' : 'Sign Up'}
            {!loading && <ArrowRight strokeWidth={1.75} className="h-5 w-5" aria-hidden="true" />}
          </Button>
        </form>

        <SocialButtons />

        <p className="pt-6 text-center text-sm text-muted">
          Already have an account?{' '}
          <button
            onClick={onSwitchToLogin}
            className="inline-flex min-h-[44px] items-center font-semibold text-ink underline underline-offset-4 hover:text-tomato"
          >
            Log in
          </button>
        </p>
      </div>
    </AuthLayout>
  )
}
