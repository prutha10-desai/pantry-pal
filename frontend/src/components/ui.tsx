'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import type { PantryCategory } from '@/data/pantry'

export function Logo({ footer = false, onDark = false }: { footer?: boolean; onDark?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Pantry Pal home"
      className={`inline-flex items-center gap-2 text-[22px] font-extrabold no-underline ${footer || onDark ? 'text-creamtext' : 'text-ink'}`}
      style={{ fontFamily: 'var(--font-fraunces), Georgia, serif' }}
    >
      {!footer && <span className="grid h-[34px] w-[34px] place-items-center rounded-full border-2 border-[var(--line)] bg-deep text-base text-creamtext" aria-hidden="true">🌿</span>}
      <span>Pantry <i className={footer || onDark ? 'text-butter' : 'text-[var(--accent-word)]'}>Pal</i></span>
    </Link>
  )
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'dark' | 'outline'
}) {
  const colors = {
    primary: 'bg-tomato text-creamtext active:bg-crimson',
    secondary: 'bg-butter text-deep',
    dark: 'bg-deep text-creamtext',
    outline: 'bg-card text-ink shadow-[inset_0_0_0_2px_var(--ink)]',
  }
  return (
    <button className={`pill-button ${colors[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}

export function Chip({
  children,
  tone = 'default',
  className = '',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: 'default' | 'yellow' | 'red' | 'green' | 'dark'
}) {
  const colors = {
    default: 'bg-card text-ink',
    yellow: 'bg-butter text-deep',
    red: 'border-transparent bg-tomato text-creamtext',
    green: 'border-transparent bg-leaf text-creamtext',
    dark: 'border-transparent bg-deep text-creamtext',
  }
  if (props.onClick || props.type === 'button') {
    return <button className={`chip ${colors[tone]} ${className}`} {...props}>{children}</button>
  }
  return <span className={`chip ${colors[tone]} ${className}`}>{children}</span>
}

export function Card({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return <div className={`card-surface p-5 ${className}`}>{children}</div>
}

export function CountUp({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(value)
      return
    }
    const start = performance.now()
    let frame = 0
    const animate = (now: number) => {
      const progress = Math.min((now - start) / 700, 1)
      setDisplayValue(Math.round(value * progress))
      if (progress < 1) frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [value])
  return <>{displayValue}</>
}

export function RecipeCard({
  recipe,
  saved,
  onToggleSaved,
  onRemove,
}: {
  recipe: Recipe
  saved?: boolean
  onToggleSaved?: (recipe: Recipe) => void
  onRemove?: (recipe: Recipe) => void
}) {
  const [expanded, setExpanded] = useState(false)
  const palette = ['bg-tomato text-creamtext', 'bg-butter text-deep', 'bg-leaf text-creamtext', 'bg-deep text-creamtext']
  const colorIndex = Math.abs((recipe.name || '').length) % palette.length
  const ingredients = Array.isArray(recipe.ingredients)
    ? recipe.ingredients
    : typeof recipe.ingredients === 'string'
      ? recipe.ingredients.split(',').map((item) => item.trim()).filter(Boolean)
      : []
  const steps = Array.isArray(recipe.steps)
    ? recipe.steps
    : typeof recipe.instructions === 'string'
      ? recipe.instructions.split('.').map((step) => step.trim()).filter(Boolean)
      : []

  return (
    <article className="card-surface overflow-hidden">
      <div className={`grid min-h-24 place-items-center border-b-2 border-[var(--line)] p-5 text-4xl ${palette[colorIndex]}`} aria-hidden="true">
        {recipeIllustrations[recipe.img || ''] || '🍲'}
      </div>
      <div className="space-y-3 p-5">
        <h3 className="text-2xl">{recipe.name}</h3>
        <div className="flex flex-wrap gap-2">
          <span className="chip bg-butter text-deep">{recipe.diet || 'Any diet'}</span>
          <span className="chip">{recipe.level || 'Easy'}</span>
          {recipe.time && <span className="chip">{recipe.time}</span>}
        </div>
        <div className="flex flex-wrap gap-2" aria-label="Ingredients">
          {ingredients.slice(0, 5).map((ingredient) => <span className="chip" key={ingredient}>{ingredient}</span>)}
          {ingredients.length > 5 && <span className="self-center text-sm text-muted">+{ingredients.length - 5} more</span>}
        </div>
        {expanded && steps.length > 0 && (
          <ol className="list-inside list-decimal space-y-2 border-t border-[var(--line)] pt-3">
            {steps.map((step, index) => <li key={`${index}-${step}`} className="text-sm leading-relaxed">{step}</li>)}
          </ol>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button type="button" className="min-h-11 font-bold underline underline-offset-4" onClick={() => setExpanded((open) => !open)} aria-expanded={expanded}>
            {expanded ? 'Hide instructions' : 'View instructions'}
          </button>
          {onToggleSaved && (
            <Button type="button" variant={saved ? 'secondary' : 'primary'} onClick={() => onToggleSaved(recipe)}>
              {saved ? '✓ Saved' : '🔖 Save recipe'}
            </Button>
          )}
          {onRemove && (
            <Button type="button" variant="outline" onClick={() => onRemove(recipe)}>Remove</Button>
          )}
        </div>
      </div>
    </article>
  )
}

export function PageIntro({
  eyebrow,
  title,
  accent,
  description,
}: {
  eyebrow?: string
  title: string
  accent?: string
  description?: string
}) {
  return (
    <header className="mb-8 space-y-3">
      {eyebrow && <span className="chip bg-butter text-deep">{eyebrow}</span>}
      <h1 className="text-[clamp(2.5rem,5vw,4rem)]">{title} {accent && <span className="text-[var(--accent-word)]">{accent}</span>}</h1>
      {description && <p className="max-w-2xl text-lg text-muted">{description}</p>}
    </header>
  )
}

export type Recipe = {
  _id?: string
  name: string
  ingredients?: string[] | string
  steps?: string[]
  instructions?: string
  time?: string
  level?: string
  diet?: string
  img?: string
}

const recipeIllustrations: Record<string, string> = {
  omelette: '🍳',
  paneer: '🧀',
  bowl: '🥗',
  eggs: '🥚',
}

export function CategoryEmoji({ category }: { category: PantryCategory }) {
  return <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full border-2 border-[var(--line)] bg-butter text-xl">{category.icon}</span>
}
