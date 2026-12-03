import React, { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, ChefHat, Clock, Flame, Mic, MicOff, Sparkles, RotateCcw, AlertCircle, CookingPot } from 'lucide-react'
import { getApiBase } from '../apiBase'
import RecipeChat from './RecipeChat'
import { Button, Select, Accent, Sticker, Chip, Notice } from './ui'

const API_BASE = getApiBase()

const STEP_TONES = ['bg-saffron', 'bg-pistachio', 'bg-blush', 'bg-mint', 'bg-butter']

const RecipeCard = ({ recipe }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      aria-label={isFlipped ? `${recipe.name}: instructions. Activate to see the overview.` : `${recipe.name}: overview. Activate to see the instructions.`}
      className="group relative h-[520px] w-full cursor-pointer rounded-[30px] perspective-1000"
      onClick={() => setIsFlipped(!isFlipped)}
      onKeyDown={(e) => {
        if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          setIsFlipped(!isFlipped);
        }
      }}
    >
      <motion.div
        className="relative h-full w-full transition-all duration-700 preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front Side */}
        <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[30px] border-2 border-ink bg-paper shadow-hard-lg backface-hidden">
          <div className="relative flex h-[42%] shrink-0 items-center justify-center border-b-2 border-ink bg-pistachio bg-dots bg-dots p-6">
            <Sticker icon={ChefHat} tone="bg-saffron" size="xl" className="-rotate-6" />
            <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em]">
              <RotateCcw strokeWidth={1.75} className="h-3.5 w-3.5" aria-hidden="true" />
              Tap to flip
            </span>
          </div>
          <div className="custom-scrollbar flex-1 overflow-y-auto p-6">
            <h3 className="font-display text-3xl font-black leading-tight tracking-headline">{recipe.name}</h3>
            <div className="mb-5 mt-4 flex flex-wrap gap-2">
              <Chip tone="bg-mint" className="py-1 text-xs">
                <ChefHat strokeWidth={1.75} className="h-3.5 w-3.5" aria-hidden="true" /> {recipe.diet || 'Standard'}
              </Chip>
              <Chip tone="bg-butter" className="py-1 text-xs">
                <Clock strokeWidth={1.75} className="h-3.5 w-3.5" aria-hidden="true" /> 30 mins
              </Chip>
              <Chip tone="bg-blush" className="py-1 text-xs">
                <Flame strokeWidth={1.75} className="h-3.5 w-3.5" aria-hidden="true" /> 450 kcal
              </Chip>
            </div>
            <div className="space-y-2">
                <p className="mono-label text-muted">Ingredients preview</p>
                <div className="flex flex-wrap gap-2">
                    {(recipe.ingredients || []).slice(0, 5).map((ing, i) => (
                        <span key={i} className="rounded-full border-2 border-ink bg-white px-3 py-1 text-sm">{ing}</span>
                    ))}
                    {(recipe.ingredients || []).length > 5 && (
                        <span className="px-2 py-1 text-sm text-muted">+{(recipe.ingredients || []).length - 5} more</span>
                    )}
                </div>
            </div>
          </div>
        </div>

        {/* Back Side */}
        <div
          className="custom-scrollbar absolute inset-0 overflow-y-auto rounded-[30px] border-2 border-ink bg-paper p-7 shadow-hard-lg backface-hidden"
          style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}
        >
          <div className="mb-6 flex items-center justify-between border-b-2 border-ink pb-4">
             <h3 className="font-display text-2xl font-black tracking-headline">Instructions</h3>
             <button className="font-mono text-xs font-medium uppercase tracking-[0.12em] underline underline-offset-4 hover:text-tomato">Save Recipe</button>
          </div>

          <div className="space-y-5">
            {(recipe.steps || (typeof recipe.instructions === 'string' ? recipe.instructions.split('.') : ["Follow standard cooking procedures."])).map((step, i) => (
              step.trim() && (
                <div key={i} className="flex gap-4">
                  <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border-2 border-ink font-mono text-sm font-medium ${STEP_TONES[i % STEP_TONES.length]}`}>
                    {i + 1}
                  </div>
                  <p className="pt-1.5 text-sm leading-relaxed">{step}</p>
                </div>
              )
            ))}
          </div>

          <div className="mt-8 border-t-2 border-ink/15 pt-6 text-center">
               <button className="text-sm font-medium text-muted underline-offset-4 hover:underline">Tap card to see overview</button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function RecipeGenerator({ user, onRecipeGenerated }) {
  const [inputValue, setInputValue] = useState('')
  const [ingredients, setIngredients] = useState([])
  const [diet, setDiet] = useState('Any')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [generatedRecipe, setGeneratedRecipe] = useState(null)
  const [isListening, setIsListening] = useState(false)
  const recognitionRef = useRef(null)

  // Initialize speech recognition for voice ingredient input
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = 'en-US'

      recognitionRef.current.onstart = () => setIsListening(true)

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        // Split by commas or "and" to add multiple ingredients
        const spoken = transcript.split(/,|\band\b/).map(s => s.trim()).filter(Boolean)
        spoken.forEach(item => {
          if (item && !ingredients.includes(item)) {
            setIngredients(prev => [...prev, item])
          }
        })
        setIsListening(false)
      }

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error)
        setError(`Voice input error: ${event.error}`)
        setIsListening(false)
      }

      recognitionRef.current.onend = () => setIsListening(false)
    }

    return () => {
      if (recognitionRef.current) recognitionRef.current.stop()
    }
  }, [ingredients])

  const toggleListening = () => {
    if (!recognitionRef.current) {
      setError('Voice input not supported in your browser. Please use Chrome, Edge, or Safari.')
      return
    }
    if (isListening) {
      recognitionRef.current.stop()
    } else {
      setError('')
      recognitionRef.current.start()
    }
  }

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addIngredient(inputValue);
    }
  }

  const addIngredient = (val) => {
    const trimmed = val.trim();
    if (trimmed && !ingredients.includes(trimmed)) {
        setIngredients([...ingredients, trimmed]);
        setInputValue('');
    }
  }

  const removeIngredient = (ing) => {
    setIngredients(ingredients.filter(i => i !== ing));
  }

  const handleGenerate = async (e) => {
    e.preventDefault()
    setError('')
    setGeneratedRecipe(null)

    if (ingredients.length === 0) {
      setError('Please add at least one ingredient')
      return
    }

    setLoading(true)

    try {
      const token = localStorage.getItem('token')
      const response = await axios.post(
        `${API_BASE}/generate-recipe`,
        { ingredients: ingredients.join(', '), diet },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      // Mock steps for UI dev if API doesn't return steps arrow
      const recipeData = response.data.recipe;
      if (!recipeData.steps && recipeData.instructions && typeof recipeData.instructions === 'string') {
          recipeData.steps = recipeData.instructions.split('.').filter(s => s.trim().length > 0);
      }
      // Also ensure ingredients is an array if it returned string
      if (typeof recipeData.ingredients === 'string') {
        recipeData.ingredients = recipeData.ingredients.split(',').map(s => s.trim());
      }

      setGeneratedRecipe(recipeData)
      if (onRecipeGenerated) {
         onRecipeGenerated(recipeData)
      }
    } catch (err) {
      const status = err.response?.status
      if (status === 401 || status === 403) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setError('Your session expired. Please log in again to generate recipes.')
      } else {
        setError(err.response?.data?.error || 'Failed to generate recipe')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-6xl pb-20">

      {/* Input Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        aria-labelledby="generator-heading"
        className="mb-12 rounded-[32px] border-2 border-ink bg-ink p-6 text-cream shadow-hard-lg-saffron sm:p-10"
      >
        <div className="mb-8">
            <span className="mono-label text-saffron">Powered by Google Gemini</span>
            <h1 id="generator-heading" className="headline mt-3 text-[clamp(40px,5vw,64px)]">
              Cook smart <Accent className="text-saffron">with AI.</Accent>
            </h1>
            <p className="mt-3 text-cream/85">Enter ingredients and let AI create magic.</p>
        </div>

        {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6">
                <Notice icon={AlertCircle}>{error}</Notice>
            </motion.div>
        )}

        {/* Ingredient field: chips + input */}
        <label htmlFor="ingredient-input" className="mono-label mb-2 block text-cream">Ingredients</label>
        <div className="mb-6 flex flex-wrap items-center gap-2 rounded-[22px] border-2 border-cream bg-paper p-2 text-ink focus-within:outline focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-saffron">
            <AnimatePresence>
                {ingredients.map(ing => (
                    <motion.span
                        key={ing}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-saffron py-0 pl-4 pr-0 text-sm font-semibold"
                    >
                        {ing}
                        <button
                            type="button"
                            onClick={() => removeIngredient(ing)}
                            aria-label={`Remove ${ing}`}
                            className="-my-0.5 inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-butter"
                        >
                            <X strokeWidth={1.75} className="h-4 w-4" />
                        </button>
                    </motion.span>
                ))}
            </AnimatePresence>
            <input
                id="ingredient-input"
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder={isListening ? 'Listening... say your ingredients' : 'Type ingredient and press Enter (e.g. eggs, flour)'}
                className="min-h-[44px] min-w-[12rem] flex-1 bg-transparent px-2 text-base text-ink placeholder:text-muted/70 focus:outline-none focus-visible:outline-none"
                disabled={isListening}
            />
            <div className="flex items-center gap-2">
              {inputValue && (
                  <button
                      type="button"
                      onClick={() => addIngredient(inputValue)}
                      aria-label="Add ingredient"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-saffron transition-colors hover:bg-butter"
                  >
                      <Plus strokeWidth={1.75} className="h-5 w-5" />
                  </button>
              )}
              {/* Voice Input Button */}
              <button
                type="button"
                onClick={toggleListening}
                aria-label={isListening ? 'Stop listening' : 'Voice input'}
                aria-pressed={isListening}
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink transition-colors ${
                  isListening ? 'bg-tomato text-white motion-safe:animate-pulse' : 'bg-blush text-ink hover:bg-butter'
                }`}
                title={isListening ? 'Stop listening' : 'Voice input'}
              >
                {isListening ? <MicOff strokeWidth={1.75} className="h-5 w-5" /> : <Mic strokeWidth={1.75} className="h-5 w-5" />}
              </button>
            </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-stretch justify-between gap-4 md:flex-row md:items-end">
             <Select
                label="Diet"
                labelClassName="mono-label !text-xs !font-medium text-cream"
                pill
                value={diet}
                onChange={(e) => setDiet(e.target.value)}
                className="md:w-60"
             >
                <option value="Any">Any Diet</option>
                <option value="Veg">Vegetarian</option>
                <option value="Vegan">Vegan</option>
                <option value="Keto">Keto</option>
                <option value="Paleo">Paleo</option>
             </Select>

            <Button
                variant="danger"
                size="lg"
                onClick={handleGenerate}
                disabled={loading || ingredients.length === 0}
                className="w-full !shadow-hard-saffron md:w-auto"
            >
                <Sparkles strokeWidth={1.75} className="h-5 w-5" aria-hidden="true" />
                {loading ? 'Cooking Magic...' : 'Generate recipe'}
            </Button>
        </div>
      </motion.section>

      {/* Loading State */}
      {loading && (
          <div className="flex flex-col items-center justify-center py-12 text-center" role="status">
               <Sticker icon={CookingPot} tone="bg-saffron" size="xl" className="mb-6 motion-safe:animate-bounce" />
               <h2 className="font-display text-3xl font-black tracking-headline">Whipping up something delicious...</h2>
               <p className="mt-2 text-muted">AI represents the chef!</p>
          </div>
      )}

      {/* Result */}
      {generatedRecipe && !loading && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            aria-labelledby="result-heading"
          >
             <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                 <h2 id="result-heading" className="font-display text-4xl font-black tracking-headline">
                   Your generated <Accent>recipe.</Accent>
                 </h2>
                 <Button variant="secondary" size="sm" onClick={() => setGeneratedRecipe(null)}>Clear & Start Over</Button>
             </div>

             <div className="grid items-start gap-8 lg:grid-cols-5">
               <div className="lg:col-span-3">
                 <RecipeCard recipe={generatedRecipe} />
               </div>
               <div className="lg:col-span-2">
                 <RecipeChat recipe={generatedRecipe} />
               </div>
             </div>
          </motion.section>
      )}

    </div>
  )
}
