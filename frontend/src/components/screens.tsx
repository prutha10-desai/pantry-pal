'use client'

import { FormEvent, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Mic, MicOff, Plus, RotateCcw, Send, Sparkles } from 'lucide-react'
import { CATEGORIES, EXPIRING_ITEMS, pantryKey, type PantryCategory } from '@/data/pantry'
import { usePantry, useSession } from '@/components/client-providers'
import { Button, Card, CategoryEmoji, Chip, CountUp, PageIntro, RecipeCard, type Recipe } from '@/components/ui'
import { apiRequest } from '@/lib/api'

const diets = ['Any', 'Veg', 'Vegan', 'Keto', 'Paleo']
const levels = ['Any', 'Easy', 'Medium', 'Hard']

type ExpiringItem = (typeof EXPIRING_ITEMS)[number]

function getExpiringItems(quantities: Record<string, number>) {
  return EXPIRING_ITEMS.filter((item) => quantities[pantryKey(item.categoryId, item.name)] > 0)
}

export function DashboardScreen() {
  const router = useRouter()
  const { quantities, changeQuantity } = usePantry()
  const expiringItems = getExpiringItems(quantities)
  const totalItems = Object.values(quantities).filter((quantity) => quantity > 0).length
  const nextItem = expiringItems.slice().sort((a, b) => a.days - b.days)[0]

  const dashboardCategories = [
    { name: 'Spices & Herbs', icon: '🌿', categoryIds: ['spices-herbs'] },
    { name: 'Fruits', icon: '🍋', categoryIds: ['fruits'] },
    { name: 'Vegetables', icon: '🥬', categoryIds: ['vegetables'] },
    { name: 'Dairy', icon: '🥛', categoryIds: ['dairy'] },
    { name: 'Meats & Eggs', icon: '🥩', categoryIds: ['meats'] },
    { name: 'Grains & Pulses', icon: '🍚', categoryIds: ['rice', 'pasta-noodles', 'other-grains', 'lentils-beans'] },
  ]

  function getCount(categoryIds: string[]) {
    return categoryIds.reduce((total, categoryId) => {
      const category = CATEGORIES.find((entry) => entry.id === categoryId)
      if (!category) return total
      return total + category.items.filter((item) => quantities[pantryKey(category.id, item.name)] > 0).length
    }, 0)
  }

  return (
    <div>
      <PageIntro
        eyebrow="☀️ Welcome back, chef"
        title="Use every ingredient"
        accent="wisely."
        description="Here are some of the ingredients you have available."
      />

      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {dashboardCategories.map((category, index) => (
          <button key={category.name} type="button" onClick={() => router.push('/pantry')} className={`card-surface min-h-36 p-4 text-left transition hover:-translate-y-1 ${['bg-leaf text-creamtext', 'bg-butter text-deep', 'bg-sunlit text-ink', 'bg-card text-ink', 'bg-crimson text-creamtext', 'bg-deep text-creamtext'][index]}`}>
            <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-[var(--line)] bg-card/20 text-xl" aria-hidden="true">{category.icon}</span>
            <span className="mt-4 block font-heading text-4xl font-bold"><CountUp value={getCount(category.categoryIds)} /></span>
            <span className="mt-1 block text-sm font-extrabold">{category.name}</span>
          </button>
        ))}
      </div>

      <section aria-labelledby="expiring-heading">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <h2 id="expiring-heading" className="text-3xl">Expiring <span className="accent-word">soon</span></h2>
          <span className="text-sm font-bold text-muted">{totalItems} pantry items tracked</span>
        </div>
        {expiringItems.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {expiringItems.map((item) => <ExpiryCard key={`${item.categoryId}:${item.name}`} item={item} quantity={quantities[pantryKey(item.categoryId, item.name)]} onUse={() => changeQuantity(pantryKey(item.categoryId, item.name), -1)} onRecipe={() => router.push('/recipes')} />)}
          </div>
        ) : (
          <Card className="border-dashed text-center text-muted shadow-none">
            Add ingredients to your pantry to see what needs using first.
            <div className="mt-4"><Button variant="secondary" onClick={() => router.push('/pantry')}>Open your pantry →</Button></div>
          </Card>
        )}
      </section>

      <section className="mt-7 rounded-[28px] border-2 border-[var(--line)] bg-deep p-6 text-creamtext shadow-soft sm:p-8">
        <span className="text-sm font-extrabold text-butter">✦ Gemini AI suggests</span>
        <h2 className="mt-3 max-w-2xl text-3xl sm:text-4xl">
          {nextItem ? <>Your {nextItem.name.toLowerCase()} goes first. <span className="text-butter">Cook it tonight.</span></> : <>Ready for a fresh idea? <span className="text-butter">Cook with what you have.</span></>}
        </h2>
        <Button className="mt-5" variant="secondary" onClick={() => router.push('/recipes')}>Generate a recipe →</Button>
      </section>
    </div>
  )
}

function ExpiryCard({ item, quantity, onUse, onRecipe }: { item: ExpiringItem; quantity: number; onUse: () => void; onRecipe: () => void }) {
  const category = CATEGORIES.find((entry) => entry.id === item.categoryId)
  const pantryItem = category?.items.find((entry) => entry.name === item.name)
  return (
    <Card>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-3xl" aria-hidden="true">{pantryItem?.emoji || '🥬'}</span>
          <div><h3 className="text-xl">{item.name}</h3><p className="mt-1 text-sm text-muted">{category?.name} · {quantity} {quantity === 1 ? 'item' : 'items'}</p></div>
        </div>
        <span className={`chip shrink-0 ${item.days <= 3 ? 'border-transparent bg-tomato text-creamtext' : 'bg-butter text-deep'}`}>{item.days} days left</span>
      </div>
      <div className="mt-4 h-2.5 overflow-hidden rounded-full border-2 border-[var(--line)] bg-cream">
        <span className={`expiry-fill ${item.days <= 3 ? 'bg-tomato' : 'bg-butter'}`} style={{ width: `${Math.min(item.days * 10, 100)}%` }} />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button type="button" onClick={onRecipe}>Find a recipe →</Button>
        <Button type="button" variant="outline" onClick={onUse}>Mark one used</Button>
      </div>
    </Card>
  )
}

export function PantryScreen() {
  const { quantities, updateQuantity, removeQuantity } = usePantry()
  const [selectedId, setSelectedId] = useState(CATEGORIES[0].id)
  const [customCategories, setCustomCategories] = useState<PantryCategory[]>([])
  const [addingCategory, setAddingCategory] = useState(false)
  const [categoryName, setCategoryName] = useState('')
  const categories = [...CATEGORIES, ...customCategories]
  const selected = categories.find((category) => category.id === selectedId) || CATEGORIES[0]
  const selectedCount = Object.values(quantities).filter((quantity) => quantity > 0).length

  function addCategory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = categoryName.trim()
    if (!name) return
    const id = `custom-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
    if (categories.some((category) => category.id === id)) return
    const category = { id, name, icon: '📦', items: [] }
    setCustomCategories((current) => [...current, category])
    setSelectedId(id)
    setCategoryName('')
    setAddingCategory(false)
  }

  return (
    <div>
      <PageIntro eyebrow={`${selectedCount} items added`} title="Your" accent="ingredients." description="Choose a shelf, then update what you have. Changes appear on your dashboard right away." />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((category, index) => {
          const count = category.items.filter((item) => quantities[pantryKey(category.id, item.name)] > 0).length
          return (
            <button type="button" key={category.id} onClick={() => setSelectedId(category.id)} aria-expanded={selected.id === category.id} className={`card-surface min-h-40 p-4 text-left transition hover:-translate-y-1 ${selected.id === category.id ? 'bg-butter text-deep ring-2 ring-deep' : ['bg-card', 'bg-sunlit', 'bg-leaf text-creamtext', 'bg-card'][index % 4]}`}>
              <div className="flex items-start justify-between gap-2"><CategoryEmoji category={category} /><span aria-hidden="true">{selected.id === category.id ? '⌃' : '⌄'}</span></div>
              <span className="mt-3 block font-heading text-lg font-semibold leading-tight">{category.name}</span>
              <span className="mt-2 inline-flex rounded-full border-2 border-[var(--line)] bg-card px-2.5 py-1 text-xs font-extrabold text-ink">{count ? `${count} selected` : 'None selected'}</span>
            </button>
          )
        })}
        <div className="card-surface flex min-h-40 flex-col items-center justify-center border-dashed bg-transparent p-4 text-center shadow-none">
          {addingCategory ? (
            <form onSubmit={addCategory} className="w-full space-y-2">
              <label htmlFor="category-name" className="sr-only">Category name</label>
              <input id="category-name" className="input-field" value={categoryName} onChange={(event) => setCategoryName(event.target.value)} maxLength={30} autoFocus placeholder="Category name" />
              <div className="flex gap-2"><Button className="flex-1" type="submit">Create</Button><Button className="flex-1" type="button" variant="secondary" onClick={() => setAddingCategory(false)}>Cancel</Button></div>
            </form>
          ) : (
            <button type="button" onClick={() => setAddingCategory(true)} className="flex min-h-32 w-full flex-col items-center justify-center gap-2 font-heading text-lg font-semibold">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-butter text-2xl text-deep" aria-hidden="true"><Plus size={22} /></span>
              Add category<span className="font-sans text-xs font-bold text-muted">Custom category</span>
            </button>
          )}
        </div>
      </div>

      <section className="card-surface mt-5 p-5 sm:p-6" aria-labelledby="pantry-panel-heading">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3"><CategoryEmoji category={selected} /><div><h2 id="pantry-panel-heading" className="text-2xl">{selected.icon} {selected.name}</h2><p className="text-sm text-muted">{selected.items.length} items available</p></div></div>
          {selected.items.some((item) => quantities[pantryKey(selected.id, item.name)] > 0) && <Button variant="secondary" onClick={() => selected.items.forEach((item) => removeQuantity(pantryKey(selected.id, item.name)))}>Clear shelf</Button>}
        </div>
        {selected.items.length ? (
          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {selected.items.map((item) => {
              const key = pantryKey(selected.id, item.name)
              const quantity = quantities[key] || 0
              return (
                <div key={item.name} className={`flex min-h-16 items-center gap-2 rounded-2xl border-2 border-[var(--line)] p-2 ${quantity > 0 ? 'bg-sunlit' : 'bg-cream'}`}>
                  <span className="text-2xl" aria-hidden="true">{item.emoji}</span>
                  <span className="min-w-0 flex-1 truncate font-bold">{item.name}</span>
                  <div className="flex items-center gap-1">
                    <button type="button" className="grid h-9 w-9 place-items-center rounded-full bg-butter font-extrabold text-deep" aria-label={`Decrease ${item.name}`} onClick={() => updateQuantity(key, quantity - 1)}>−</button>
                    <span className="min-w-6 text-center font-extrabold" aria-live="polite">{quantity}</span>
                    <button type="button" className="grid h-9 w-9 place-items-center rounded-full bg-butter font-extrabold text-deep" aria-label={`Increase ${item.name}`} onClick={() => updateQuantity(key, quantity + 1)}>+</button>
                  </div>
                  {quantity > 0 && <button type="button" className="grid h-9 w-9 place-items-center rounded-full text-sm font-extrabold hover:bg-tomato hover:text-creamtext" aria-label={`Reset ${item.name} quantity`} onClick={() => updateQuantity(key, 0)}><RotateCcw size={16} aria-hidden="true" /></button>}
                </div>
              )
            })}
          </div>
        ) : <p className="rounded-2xl bg-cream p-5 text-center text-muted">This custom shelf is ready for ingredients.</p>}
      </section>
    </div>
  )
}

type SpeechRecognitionLike = {
  lang: string
  continuous: boolean
  interimResults: boolean
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: ((event: { error: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

type SpeechWindow = Window & {
  SpeechRecognition?: new () => SpeechRecognitionLike
  webkitSpeechRecognition?: new () => SpeechRecognitionLike
}

function readSavedIds() {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem('savedRecipeIds') || '[]')
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : []
  } catch {
    return []
  }
}

function useSavedRecipeIds() {
  const [ids, setIds] = useState<string[]>([])
  const [ready, setReady] = useState(false)
  useEffect(() => { setIds(readSavedIds()); setReady(true) }, [])
  function toggle(recipe: Recipe) {
    if (!recipe._id) return
    const current = readSavedIds()
    const next = current.includes(recipe._id) ? current.filter((id) => id !== recipe._id) : [...current, recipe._id]
    localStorage.setItem('savedRecipeIds', JSON.stringify(next))
    setIds(next)
  }
  return { ids, ready, toggle }
}

export function RecipesScreen() {
  const { quantities } = usePantry()
  const { token, logout } = useSession()
  const [manualIngredients, setManualIngredients] = useState<string[]>([])
  const [ingredientInput, setIngredientInput] = useState('')
  const [excluded, setExcluded] = useState<string[]>([])
  const [diet, setDiet] = useState('Any')
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [listening, setListening] = useState(false)
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null)
  const { ids: savedIds, toggle: toggleSaved } = useSavedRecipeIds()
  const availableIngredients = useMemo(() => CATEGORIES.flatMap((category) => category.items.filter((item) => quantities[pantryKey(category.id, item.name)] > 0).map((item) => item.name)), [quantities])
  const ingredients = Array.from(new Set([...availableIngredients, ...manualIngredients]))
  const includedIngredients = ingredients.filter((ingredient) => !excluded.includes(ingredient))

  useEffect(() => {
    setExcluded([])
  }, [availableIngredients.join('|')])

  useEffect(() => {
    const speechWindow = window as SpeechWindow
    const SpeechRecognition = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition
    if (!SpeechRecognition) return
    const recognition = new SpeechRecognition()
    recognition.lang = 'en-US'
    recognition.continuous = false
    recognition.interimResults = false
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript || ''
      const spokenItems = transcript.split(/,|\band\b/i).map((part) => part.trim()).filter(Boolean)
      setManualIngredients((current) => Array.from(new Set([...current, ...spokenItems])))
      setListening(false)
    }
    recognition.onerror = (event) => {
      setError(`Voice input error: ${event.error}`)
      setListening(false)
    }
    recognition.onend = () => setListening(false)
    recognitionRef.current = recognition
    return () => recognition.stop()
  }, [])

  function addManualIngredient(value = ingredientInput) {
    const ingredient = value.trim()
    if (ingredient && !ingredients.some((item) => item.toLowerCase() === ingredient.toLowerCase())) {
      setManualIngredients((current) => [...current, ingredient])
    }
    setIngredientInput('')
  }

  function toggleIngredient(name: string) {
    setExcluded((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name])
  }

  async function generateRecipe() {
    if (!token || includedIngredients.length === 0) {
      setError('Add at least one ingredient to generate a recipe.')
      return
    }
    setError('')
    setLoading(true)
    setRecipe(null)
    try {
      const response = await apiRequest<{ recipe: Recipe }>('/generate-recipe', {
        method: 'POST',
        body: JSON.stringify({ ingredients: includedIngredients.join(', '), diet }),
      }, token)
      setRecipe(response.recipe)
    } catch (generationError) {
      const status = (generationError as { status?: number }).status
      if (status === 401 || status === 403) logout()
      setError(generationError instanceof Error ? generationError.message : 'Failed to generate a recipe.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <section className="card-surface mb-7 bg-deep p-5 text-creamtext sm:p-8">
        <span className="text-sm font-extrabold text-butter">Powered by Google Gemini</span>
        <h1 className="mt-3 text-[clamp(2.5rem,5vw,4rem)]">Cook smart <span className="text-butter">with AI.</span></h1>
        <p className="mt-3 text-creamtext/85">Enter ingredients and let AI create magic.</p>

        <div className="mt-6">
          <label htmlFor="ingredient-entry" className="mb-2 block text-sm font-extrabold">Ingredients</label>
          <div className="flex flex-wrap items-center gap-2 rounded-[22px] border-2 border-card bg-card p-2 text-ink">
            {ingredients.map((ingredient) => {
              const included = !excluded.includes(ingredient)
              return (
                <span className={`chip p-0 ${included ? 'bg-butter text-deep' : 'opacity-60'}`} key={ingredient}>
                  <button type="button" className="min-h-8 rounded-l-full px-3" onClick={() => toggleIngredient(ingredient)} aria-pressed={included} title={included ? 'Tap to exclude' : 'Tap to include'}>{ingredient}</button>
                  {!availableIngredients.includes(ingredient) && <button type="button" className="grid h-8 w-8 place-items-center rounded-full hover:bg-tomato hover:text-creamtext" aria-label={`Remove ${ingredient}`} onClick={() => setManualIngredients((current) => current.filter((item) => item !== ingredient))}>×</button>}
                </span>
              )
            })}
            <input id="ingredient-entry" className="min-h-11 min-w-40 flex-1 bg-transparent px-2 text-ink outline-none placeholder:text-muted" value={ingredientInput} onChange={(event) => setIngredientInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ',') { event.preventDefault(); addManualIngredient() } }} placeholder={listening ? 'Listening… say ingredients' : 'Type ingredient and press Enter'} disabled={listening} />
            {ingredientInput && <button type="button" className="grid h-10 w-10 place-items-center rounded-full bg-butter text-deep" onClick={() => addManualIngredient()} aria-label="Add ingredient"><Plus size={18} /></button>}
            <button type="button" className={`grid h-10 w-10 place-items-center rounded-full ${listening ? 'bg-tomato text-creamtext' : 'bg-butter text-deep'}`} aria-label={listening ? 'Stop voice input' : 'Voice input'} aria-pressed={listening} onClick={() => {
              if (!recognitionRef.current) { setError('Voice input is not supported in this browser.'); return }
              setError('')
              if (listening) recognitionRef.current.stop()
              else { setListening(true); recognitionRef.current.start() }
            }}>{listening ? <MicOff size={18} /> : <Mic size={18} />}</button>
          </div>
          {!availableIngredients.length && <p className="mt-2 text-sm text-creamtext/80">Your pantry is empty. Add ingredients above or visit <a className="font-extrabold underline" href="/pantry">your pantry</a>.</p>}
        </div>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <fieldset>
            <legend className="mb-2 text-sm font-extrabold text-creamtext">Diet</legend>
            <div className="flex flex-wrap gap-2">
              {diets.map((value) => <button key={value} type="button" className={`chip ${diet === value ? 'bg-butter text-deep' : 'bg-card text-ink'}`} aria-pressed={diet === value} onClick={() => setDiet(value)}>{value === 'Any' ? 'Any diet' : value === 'Veg' ? 'Vegetarian' : value}</button>)}
            </div>
          </fieldset>
          <Button type="button" disabled={loading || includedIngredients.length === 0} onClick={generateRecipe}>
            <Sparkles size={18} aria-hidden="true" />{loading ? 'Cooking up ideas…' : 'Generate recipe'}
          </Button>
        </div>
        {error && <p className="mt-4 rounded-xl border-2 border-creamtext/70 bg-tomato p-3 font-bold text-creamtext" role="alert">{error}</p>}
      </section>

      {loading && (
        <div role="status" aria-label="Generating a recipe" className="grid gap-4 lg:grid-cols-2">
          <div className="skeleton" /><div className="skeleton" />
        </div>
      )}
      {recipe && !loading && (
        <section className="grid items-start gap-5 lg:grid-cols-[1.2fr_0.8fr]" aria-label="Generated recipe">
          <RecipeCard recipe={recipe} saved={Boolean(recipe._id && savedIds.includes(recipe._id))} onToggleSaved={toggleSaved} />
          <RecipeChat recipe={recipe} onRecipeUpdate={(updated) => setRecipe((current) => current ? { ...current, ...updated } : current)} />
        </section>
      )}
    </div>
  )
}

function RecipeChat({ recipe, onRecipeUpdate }: { recipe: Recipe; onRecipeUpdate: (recipe: Partial<Recipe>) => void }) {
  const { token, logout } = useSession()
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let active = true
    if (!token || !recipe._id) return
    apiRequest<{ messages: { role: string; content: string }[] }>(`/recipe-chat/${encodeURIComponent(recipe._id)}`, {}, token)
      .then((response) => { if (active) setMessages(response.messages || []) })
      .catch((chatError) => {
        if (!active) return
        if ([401, 403].includes((chatError as { status?: number }).status || 0)) logout()
        setError(chatError instanceof Error ? chatError.message : 'Could not load this recipe chat.')
      })
    return () => { active = false }
  }, [recipe._id, token, logout])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const message = input.trim()
    if (!token || !recipe._id || !message) return
    setLoading(true)
    setError('')
    try {
      const response = await apiRequest<{ message: { role: string; content: string }; updatedRecipe?: Partial<Recipe> }>('/recipe-chat', {
        method: 'POST',
        body: JSON.stringify({ generatedRecipeId: recipe._id, message }),
      }, token)
      setMessages((current) => [...current, response.message])
      if (response.updatedRecipe) onRecipeUpdate(response.updatedRecipe)
      setInput('')
    } catch (chatError) {
      const status = (chatError as { status?: number }).status
      if (status === 401 || status === 403) logout()
      setError(chatError instanceof Error ? chatError.message : 'Failed to send your message.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="card-surface overflow-hidden" aria-labelledby="chef-chat-heading">
      <header className="border-b-2 border-[var(--line)] bg-tomato p-4 text-creamtext">
        <h2 id="chef-chat-heading" className="text-2xl">Ask the chef</h2>
        <p className="text-sm">Questions, swaps, timing and more</p>
      </header>
      <div className="border-b border-[var(--line)] p-4">
        <h3 className="font-bold">{recipe.name}</h3>
        <p className="mt-1 text-xs text-muted">Time: {recipe.time || '—'} · Level: {recipe.level || '—'} · Diet: {recipe.diet || '—'}</p>
      </div>
      <div className="max-h-80 min-h-40 space-y-3 overflow-y-auto bg-cream p-4" aria-live="polite">
        {messages.length === 0 && <p className="py-6 text-center text-sm text-muted">Ask questions about the recipe or request modifications.</p>}
        {messages.map((message, index) => (
          <div key={`${index}-${message.content}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <p className={`max-w-[85%] rounded-2xl border-2 border-[var(--line)] p-3 text-sm ${message.role === 'user' ? 'bg-deep text-creamtext' : 'bg-card'}`}>{message.content}</p>
          </div>
        ))}
        {loading && <p className="text-sm text-muted" role="status">Thinking…</p>}
        <div ref={endRef} />
      </div>
      <form className="flex gap-2 p-4" onSubmit={sendMessage}>
        <label htmlFor="chef-message" className="sr-only">Message the chef</label>
        <input id="chef-message" className="input-field min-w-0 flex-1" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about this recipe…" />
        <Button type="submit" disabled={loading || !input.trim()} aria-label="Send message"><Send size={18} /><span className="hidden sm:inline">Send</span></Button>
      </form>
      {error && <p className="px-4 pb-4 text-sm font-bold text-tomato" role="alert">{error}</p>}
    </section>
  )
}

export function SavedScreen() {
  const { token } = useSession()
  const { ids, ready: savedIdsReady, toggle } = useSavedRecipeIds()
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [diet, setDiet] = useState('Any')
  const [level, setLevel] = useState('Any')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    if (!token) return
    apiRequest<{ recipes: Recipe[] }>('/my-recipes', {}, token)
      .then((response) => { if (active) setRecipes(response.recipes || []) })
      .catch((fetchError) => { if (active) setError(fetchError instanceof Error ? fetchError.message : 'Failed to load your cookbook.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [token])

  const savedRecipes = recipes.filter((recipe) => recipe._id && ids.includes(recipe._id))
  const filtered = savedRecipes.filter((recipe) => (diet === 'Any' || recipe.diet === diet) && (level === 'Any' || recipe.level === level))

  return (
    <div>
      <PageIntro title="My" accent="cookbook." description="Your collection of AI-generated culinary favourites." />
      <div className="card-surface mb-6 space-y-4 p-4 sm:p-5">
        <FilterGroup label="Diet" options={diets} value={diet} onChange={setDiet} />
        <div className="h-px bg-[var(--line)]" />
        <FilterGroup label="Level" options={levels} value={level} onChange={setLevel} />
      </div>
      {(loading || !savedIdsReady) && <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" role="status" aria-label="Loading saved recipes"><div className="skeleton" /><div className="skeleton" /></div>}
      {error && <p className="rounded-xl border-2 border-tomato bg-sunlit p-4 font-bold" role="alert">{error}</p>}
      {!loading && savedIdsReady && !error && filtered.length > 0 && <p className="mb-4 text-sm font-extrabold text-muted" role="status">{filtered.length} {filtered.length === 1 ? 'recipe' : 'recipes'}</p>}
      {!loading && savedIdsReady && !error && filtered.length > 0 && <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filtered.map((recipe) => <RecipeCard key={recipe._id} recipe={recipe} saved onRemove={toggle} />)}</div>}
      {!loading && savedIdsReady && !error && filtered.length === 0 && (
        <Card className="border-dashed py-10 text-center shadow-none">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-butter text-2xl" aria-hidden="true">📖</span>
          <h2 className="mt-4 text-2xl">{savedRecipes.length ? 'No recipes match those filters.' : 'No saved recipes yet.'}</h2>
          <p className="mt-2 text-muted">Generate a recipe and save it to start your cookbook.</p>
          <a className="pill-button mx-auto mt-4 w-fit bg-tomato text-creamtext" href="/recipes">Generate one →</a>
        </Card>
      )}
    </div>
  )
}

function FilterGroup({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (value: string) => void }) {
  return (
    <fieldset>
      <legend className="mb-2 text-xs font-extrabold uppercase tracking-wide text-ochre">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => <button type="button" key={option} className={`chip ${value === option ? 'bg-deep text-creamtext' : ''}`} aria-pressed={value === option} onClick={() => onChange(option)}>{option === 'Any' ? `All ${label.toLowerCase()}s` : option === 'Veg' ? 'Vegetarian' : option}</button>)}
      </div>
    </fieldset>
  )
}

export function AboutScreen() {
  const features = [
    ['✨', 'Recipes that fit your shelves', 'Generate ideas using the ingredients you already have.'],
    ['⏳', 'Use ingredients in time', 'Keep track of items you want to use soon and cook with less waste.'],
    ['💬', 'A chef in your corner', 'Ask for swaps and tweaks to make a generated recipe your own.'],
    ['📖', 'A personal cookbook', 'Keep your favourite generated recipes close at hand.'],
  ]
  const stack = ['Next.js', 'React', 'Tailwind CSS', 'Node.js & Express', 'MongoDB', 'JWT', 'Google Gemini AI']
  return (
    <div>
      <PageIntro eyebrow="About Pantry Pal" title="Your AI" accent="cooking sidekick." description="Pantry Pal helps you make something delicious from the food you already have." />
      <div className="grid gap-4 sm:grid-cols-2">
        {features.map(([icon, title, description]) => <Card key={title}><span className="grid h-11 w-11 place-items-center rounded-full bg-butter text-xl" aria-hidden="true">{icon}</span><h2 className="mt-4 text-2xl">{title}</h2><p className="mt-2 leading-relaxed text-muted">{description}</p></Card>)}
      </div>
      <section className="mt-6 rounded-[28px] border-2 border-[var(--line)] bg-deep p-6 text-creamtext shadow-soft">
        <span className="text-sm font-extrabold text-butter">Technology stack</span>
        <h2 className="mt-2 text-3xl">Thoughtful tools, <span className="text-butter">one helpful kitchen.</span></h2>
        <div className="mt-5 flex flex-wrap gap-2">{stack.map((item) => <span className="chip bg-butter text-deep" key={item}>{item}</span>)}</div>
      </section>
    </div>
  )
}
