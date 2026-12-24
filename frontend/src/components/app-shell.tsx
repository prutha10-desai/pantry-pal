'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { FormEvent, useEffect, useMemo, useState } from 'react'
import { Bell, BookOpen, ChefHat, CircleUserRound, LayoutDashboard, Leaf, LogOut, Search, Settings, ShoppingBasket, X } from 'lucide-react'
import { CATEGORIES, EXPIRING_ITEMS, pantryKey } from '@/data/pantry'
import { usePantry, useSession, type User } from '@/components/client-providers'
import { Logo } from '@/components/ui'
import { apiRequest } from '@/lib/api'

const navigation = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/pantry', label: 'Your Pantry', icon: ShoppingBasket },
  { href: '/recipes', label: 'Browse Recipes', icon: ChefHat },
  { href: '/saved', label: 'My Cookbook', icon: BookOpen },
]

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== '/dashboard' && pathname.startsWith(`${href}/`))
}

function Sidebar({ close }: { close?: () => void }) {
  const pathname = usePathname()
  const { logout } = useSession()
  return (
    <aside aria-label="Main navigation" className="flex h-full flex-col bg-[var(--sidebar)] p-4 text-creamtext">
      <div className="mb-9 flex items-center justify-between gap-2 px-1 pt-2">
        <Logo onDark />
        {close && <button className="grid h-10 w-10 place-items-center rounded-full text-creamtext hover:bg-card/15 lg:hidden" onClick={close} aria-label="Close menu"><X size={20} /></button>}
      </div>
      <span className="mb-2 px-3 text-xs font-extrabold text-butter">AI KITCHEN ASSISTANT</span>
      <nav className="space-y-2">
        {navigation.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            onClick={close}
            aria-current={isActive(pathname, href) ? 'page' : undefined}
            className={`flex min-h-12 items-center gap-3 rounded-full border-2 border-transparent px-4 font-bold transition hover:translate-x-1 hover:bg-card/10 ${isActive(pathname, href) ? 'border-card bg-butter text-deep' : 'text-creamtext'}`}
          >
            <Icon size={19} aria-hidden="true" />{label}
          </Link>
        ))}
        <Link
          href="/about"
          onClick={close}
          aria-current={isActive(pathname, '/about') ? 'page' : undefined}
          className={`flex min-h-12 items-center gap-3 rounded-full border-2 border-transparent px-4 font-bold transition hover:translate-x-1 hover:bg-card/10 ${isActive(pathname, '/about') ? 'border-card bg-butter text-deep' : 'text-creamtext'}`}
        >
          <Leaf size={19} aria-hidden="true" />About Pantry Pal
        </Link>
      </nav>
      <button type="button" onClick={logout} className="mt-auto flex min-h-12 items-center gap-3 rounded-full border-2 border-card/35 px-4 font-bold hover:bg-card/10">
        <LogOut size={18} aria-hidden="true" />Log out
      </button>
    </aside>
  )
}

function SettingsPopover({ onClose }: { onClose: () => void }) {
  const [theme, setTheme] = useState('light')
  const [language, setLanguage] = useState('English')

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || 'light')
    setLanguage(localStorage.getItem('pp_language') || 'English')
  }, [])

  function changeTheme(value: string) {
    if (value !== 'light' && value !== 'dark') return
    document.documentElement.dataset.theme = value
    localStorage.setItem('pp', value)
    setTheme(value)
  }

  return (
    <section className="absolute right-0 top-[calc(100%+10px)] z-50 w-[min(320px,calc(100vw-32px))] rounded-[24px] border-2 border-[var(--line)] bg-card p-5 text-ink shadow-soft" aria-label="Settings">
      <div className="flex items-center justify-between">
        <h2 className="text-xl">Settings</h2>
        <button type="button" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full hover:bg-butter" aria-label="Close settings"><X size={18} /></button>
      </div>
      <fieldset className="mt-4">
        <legend className="mb-2 text-sm font-extrabold text-ochre">Theme</legend>
        <div className="flex gap-2">
          {(['light', 'dark'] as const).map((value) => (
            <button type="button" key={value} aria-pressed={theme === value} onClick={() => changeTheme(value)} className={`chip flex-1 justify-center ${theme === value ? 'bg-deep text-creamtext' : ''}`}>
              {value === 'light' ? '☀️ Light' : '🌙 Dark'}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="mt-4 block text-sm font-extrabold text-ochre">
        Language
        <select className="input-field mt-2" value={language} onChange={(event) => { setLanguage(event.target.value); localStorage.setItem('pp_language', event.target.value) }}>
          {['English', 'Spanish', 'French', 'German', 'Hindi'].map((option) => <option key={option}>{option}</option>)}
        </select>
      </label>
    </section>
  )
}

function ProfilePopover({ onClose }: { onClose: () => void }) {
  const { user, token, updateUser, logout } = useSession()
  const [form, setForm] = useState({
    username: user?.username || '',
    email: user?.email || '',
    phone: user?.phone || '',
    location: user?.location || '',
  })
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setForm({
      username: user?.username || '',
      email: user?.email || '',
      phone: user?.phone || '',
      location: user?.location || '',
    })
  }, [user])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!token) return
    setSaving(true)
    setError('')
    setSaved(false)
    try {
      const response = await apiRequest<{ user: User }>('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(form),
      }, token)
      updateUser(response.user)
      setSaved(true)
    } catch (profileError) {
      const status = (profileError as { status?: number }).status
      if (status === 401 || status === 403) logout()
      setError(profileError instanceof Error ? profileError.message : 'Could not save your profile.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="absolute right-0 top-[calc(100%+10px)] z-50 w-[min(360px,calc(100vw-32px))] rounded-[24px] border-2 border-[var(--line)] bg-card p-5 text-ink shadow-soft" aria-label="Profile">
      <div className="flex items-center justify-between">
        <h2 className="text-xl">My Profile</h2>
        <button type="button" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full hover:bg-butter" aria-label="Close profile"><X size={18} /></button>
      </div>
      <form className="mt-4 space-y-3" onSubmit={submit}>
        {[
          ['username', 'Name', 'text'],
          ['email', 'Email', 'email'],
          ['phone', 'Phone', 'tel'],
          ['location', 'Location', 'text'],
        ].map(([field, label, type]) => (
          <label key={field} className="block text-sm font-extrabold">
            {label}
            <input
              className="input-field mt-1"
              type={type}
              value={form[field as keyof typeof form]}
              onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.value }))}
              required={field === 'username' || field === 'email'}
            />
          </label>
        ))}
        {error && <p className="text-sm font-bold text-tomato" role="alert">{error}</p>}
        {saved && <p className="text-sm font-bold text-leaf" role="status">Profile saved successfully.</p>}
        <button type="submit" className="pill-button w-full bg-tomato text-creamtext" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button>
      </form>
    </section>
  )
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, token, ready, error: sessionError } = useSession()
  const { quantities } = usePantry()
  const [menuOpen, setMenuOpen] = useState(false)
  const [popover, setPopover] = useState<'settings' | 'profile' | 'notifications' | null>(null)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    if (ready && !token) router.replace('/login')
  }, [ready, router, token])

  const searchResults = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return []
    return CATEGORIES.flatMap((category) =>
      category.items
        .filter((item) => item.name.toLowerCase().includes(term) || category.name.toLowerCase().includes(term))
        .slice(0, 5)
        .map((item) => ({ ...item, category: category.name })),
    ).slice(0, 6)
  }, [query])

  const expiring = EXPIRING_ITEMS.filter(({ categoryId, name }) => (quantities[pantryKey(categoryId, name)] || 0) > 0)

  function togglePopover(value: typeof popover) {
    setPopover((current) => current === value ? null : value)
  }

  if (!ready || !token || !user) {
    return <main className="grid min-h-screen place-items-center p-6 text-center"><p role="status">Opening your kitchen…</p></main>
  }

  return (
    <div className="min-h-screen bg-cream text-ink lg:flex">
      <div className={`fixed inset-0 z-40 lg:hidden ${menuOpen ? 'block bg-deep/60' : 'hidden'}`} onClick={() => setMenuOpen(false)} aria-hidden="true" />
      <div className={`fixed inset-y-0 left-0 z-50 w-[min(300px,85vw)] transition-transform lg:sticky lg:top-0 lg:h-screen lg:w-[250px] lg:translate-x-0 ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Sidebar close={() => setMenuOpen(false)} />
      </div>

      <main className="min-w-0 flex-1 px-4 pb-28 sm:px-6 lg:px-8 lg:pb-10">
        <header className="relative flex min-h-[76px] items-center justify-between gap-3 border-b-2 border-[var(--line)] py-3">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <button type="button" onClick={() => setMenuOpen(true)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-[var(--line)] bg-card lg:hidden" aria-label="Open menu">☰</button>
            <button type="button" onClick={() => setSearchOpen((open) => !open)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-[var(--line)] bg-card sm:hidden" aria-label="Search pantry" aria-expanded={searchOpen}><Search size={18} /></button>
            <div className="relative hidden w-full max-w-[420px] sm:block">
              <label className="sr-only" htmlFor="global-search">Search pantry</label>
              <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input id="global-search" className="input-field pl-11" placeholder="Search pantry ingredients…" value={query} onFocus={() => setSearchOpen(true)} onChange={(event) => { setQuery(event.target.value); setSearchOpen(true) }} />
              {searchOpen && query && (
                <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 rounded-2xl border-2 border-[var(--line)] bg-card p-2 shadow-soft">
                  {searchResults.length ? searchResults.map((item) => (
                    <button key={`${item.category}-${item.name}`} type="button" className="flex min-h-11 w-full items-center gap-2 rounded-xl px-3 text-left hover:bg-butter" onClick={() => { setSearchOpen(false); setQuery(''); router.push('/pantry') }}>
                      <span aria-hidden="true">{item.emoji}</span><span className="font-bold">{item.name}</span><span className="ml-auto text-xs text-muted">{item.category}</span>
                    </button>
                  )) : <p className="p-3 text-sm text-muted">No pantry ingredients found.</p>}
                </div>
              )}
            </div>
            <span className="truncate font-heading text-lg font-semibold sm:hidden">{navigation.find((item) => item.href === pathname)?.label || 'Pantry Pal'}</span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <div className="relative">
              <button type="button" onClick={() => togglePopover('notifications')} className="relative grid h-11 w-11 place-items-center rounded-full border-2 border-[var(--line)] bg-card hover:bg-butter" aria-label={`Notifications${expiring.length ? `, ${expiring.length} expiring items` : ''}`} aria-expanded={popover === 'notifications'}>
                <Bell size={19} aria-hidden="true" />
                {expiring.length > 0 && <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-tomato px-1 text-[10px] font-extrabold text-creamtext">{expiring.length}</span>}
              </button>
              {popover === 'notifications' && (
                <section className="absolute right-0 top-[calc(100%+10px)] z-50 w-[min(320px,calc(100vw-32px))] rounded-[24px] border-2 border-[var(--line)] bg-card p-5 shadow-soft" aria-label="Expiring item notifications">
                  <div className="flex items-center justify-between"><h2 className="text-xl">Expiring soon</h2><button className="grid h-10 w-10 place-items-center rounded-full hover:bg-butter" aria-label="Close notifications" onClick={() => setPopover(null)}><X size={18} /></button></div>
                  {expiring.length ? <ul className="mt-3 space-y-2">{expiring.map(({ categoryId, name, days }) => <li className="flex justify-between gap-3 rounded-xl bg-cream p-3 text-sm" key={`${categoryId}-${name}`}><span>{name}</span><span className={`chip ${days <= 3 ? 'border-transparent bg-tomato text-creamtext' : 'bg-butter text-deep'}`}>{days} days</span></li>)}</ul> : <p className="mt-3 text-sm text-muted">No expiring pantry items right now.</p>}
                </section>
              )}
            </div>
            <div className="relative">
              <button type="button" onClick={() => togglePopover('settings')} className="grid h-11 w-11 place-items-center rounded-full border-2 border-[var(--line)] bg-card hover:bg-butter" aria-label="Settings" aria-expanded={popover === 'settings'}><Settings size={19} aria-hidden="true" /></button>
              {popover === 'settings' && <SettingsPopover onClose={() => setPopover(null)} />}
            </div>
            <div className="relative">
              <button type="button" onClick={() => togglePopover('profile')} className="flex min-h-11 items-center gap-2 rounded-full border-2 border-[var(--line)] bg-card py-1 pl-1 pr-3 font-extrabold" aria-label="Open profile" aria-expanded={popover === 'profile'}>
                <span className="grid h-8 w-8 place-items-center rounded-full bg-butter text-deep" aria-hidden="true"><CircleUserRound size={19} /></span>
                <span className="hidden max-w-24 truncate sm:inline">{user.username}</span>
              </button>
              {popover === 'profile' && <ProfilePopover onClose={() => setPopover(null)} />}
            </div>
          </div>
        </header>

        {searchOpen && (
          <div className="relative mt-3 sm:hidden">
            <label className="sr-only" htmlFor="mobile-search">Search pantry</label>
            <input id="mobile-search" autoFocus className="input-field" placeholder="Search pantry ingredients…" value={query} onChange={(event) => setQuery(event.target.value)} />
            {query && <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 rounded-2xl border-2 border-[var(--line)] bg-card p-2 shadow-soft">{searchResults.length ? searchResults.map((item) => <button key={`${item.category}-${item.name}`} type="button" className="flex min-h-11 w-full items-center gap-2 rounded-xl px-3 text-left hover:bg-butter" onClick={() => { setSearchOpen(false); setQuery(''); router.push('/pantry') }}>{item.emoji} {item.name}<span className="ml-auto text-xs text-muted">{item.category}</span></button>) : <p className="p-3 text-sm text-muted">No pantry ingredients found.</p>}</div>}
          </div>
        )}
        {sessionError && <p className="mt-4 rounded-xl border-2 border-tomato bg-sunlit p-3 font-bold" role="alert">{sessionError}</p>}
        <div className="page-enter mx-auto max-w-7xl pt-7">{children}</div>
      </main>

      <nav aria-label="Mobile navigation" className="safe-bottom fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t-2 border-[var(--line)] bg-card px-2 pt-2 lg:hidden">
        {navigation.map(({ href, label, icon: Icon }) => (
          <Link href={href} key={href} aria-current={isActive(pathname, href) ? 'page' : undefined} className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-extrabold ${isActive(pathname, href) ? 'bg-butter text-deep' : 'text-ink'}`}>
            <Icon size={20} aria-hidden="true" /><span>{label === 'Your Pantry' ? 'Pantry' : label === 'Browse Recipes' ? 'Recipes' : label === 'My Cookbook' ? 'Saved' : 'Home'}</span>
          </Link>
        ))}
      </nav>
    </div>
  )
}
