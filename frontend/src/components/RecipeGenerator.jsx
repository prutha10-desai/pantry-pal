import React, { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, ChefHat, Clock, Flame, Utensils, ArrowRight, Mic, MicOff } from 'lucide-react'
import { getApiBase } from '../apiBase'

const API_BASE = getApiBase()

// Simple mapping for demo purposes - in real app, use a robust icon set or API
const getIngredientIcon = (name) => {
  const lower = name.toLowerCase();
  if (lower.includes('egg')) return '🥚';
  if (lower.includes('tomato')) return '🍅';
  if (lower.includes('onion')) return '🧅';
  if (lower.includes('cheese')) return '🧀';
  if (lower.includes('chicken')) return '🍗';
  if (lower.includes('beef') || lower.includes('meat')) return '🥩';
  if (lower.includes('carrot')) return '🥕';
  if (lower.includes('potato')) return '🥔';
  if (lower.includes('garlic')) return '🧄';
  if (lower.includes('milk')) return '🥛';
  if (lower.includes('bread')) return '🍞';
  if (lower.includes('rice')) return '🍚';
  if (lower.includes('pasta')) return '🍝';
  return '🥗'; // Default
}

const RecipeCard = ({ recipe }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative w-full h-[500px] perspective-1000 cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="relative w-full h-full preserve-3d transition-all duration-700"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front Side */}
        <div className="absolute inset-0 backface-hidden bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="h-1/2 bg-gradient-to-br from-green-100 to-emerald-50 relative p-6 flex items-center justify-center">
             <motion.span 
                initial={{ scale: 0.8 }}
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="text-9xl filter drop-shadow-md"
             >
               🍽️
             </motion.span>
             <div className="absolute top-4 right-4 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-600 shadow-sm border border-white/50">
               Click to flip ↻
             </div>
          </div>
          <div className="p-6">
            <h3 className="text-2xl font-bold font-heading text-gray-800 mb-2">{recipe.name}</h3>
            <div className="flex gap-3 mb-4 flex-wrap">
              <span className="px-3 py-1 bg-green-100 text-primary rounded-lg text-xs font-bold flex items-center gap-1">
                <ChefHat className="w-3 h-3" /> {recipe.diet || 'Standard'}
              </span>
              <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-lg text-xs font-bold flex items-center gap-1">
                 <Clock className="w-3 h-3" /> 30 mins
              </span>
              <span className="px-3 py-1 bg-red-100 text-red-600 rounded-lg text-xs font-bold flex items-center gap-1">
                 <Flame className="w-3 h-3" /> 450 kcal
              </span>
            </div>
            <div className="space-y-2">
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Ingredients Preview:</p>
                <div className="flex flex-wrap gap-2">
                    {(recipe.ingredients || []).slice(0, 5).map((ing, i) => (
                        <span key={i} className="text-sm bg-gray-50 text-gray-700 px-2 py-1 rounded-md border border-gray-200">{ing}</span>
                    ))}
                    {(recipe.ingredients || []).length > 5 && (
                        <span className="text-sm text-gray-400 px-2 py-1">+{(recipe.ingredients || []).length - 5} more</span>
                    )}
                </div>
            </div>
          </div>
        </div>

        {/* Back Side */}
        <div 
          className="absolute inset-0 backface-hidden bg-white rounded-3xl shadow-xl overflow-y-auto border border-gray-100 p-8"
          style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}
        >
          <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
             <h3 className="text-xl font-bold font-heading text-gray-800">Instructions</h3>
             <button className="text-xs font-semibold text-primary uppercase tracking-wider hover:underline">Save Recipe</button>
          </div>
          
          <div className="space-y-6">
            {(recipe.steps || (typeof recipe.instructions === 'string' ? recipe.instructions.split('.') : ["Follow standard cooking procedures."])).map((step, i) => (
              step.trim() && (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-sm">
                    {i + 1}
                  </div>
                  <p className="text-gray-600 leading-relaxed text-sm pt-1">{step}</p>
                </div>
              )
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
               <button className="text-gray-400 text-sm hover:text-gray-600 transition-colors">Tap card to see overview</button>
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
    <div className="max-w-4xl mx-auto pb-20">
      
      {/* Input Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-soft p-8 mb-12 border border-white/50"
      >
        <div className="text-center mb-8">
            <h2 className="text-3xl font-heading font-bold text-gray-800 mb-2">Cook smart with AI</h2>
            <p className="text-gray-500">Enter ingredients and let AI create magic.</p>
        </div>

        {error && (
            <motion.div 
                initial={{ opacity: 0, height: 0 }} 
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-red-50 text-red-600 px-4 py-3 rounded-xl mb-6 text-sm flex items-center gap-2 border border-red-100"
            >
                <X className="w-4 h-4" /> {error}
            </motion.div>
        )}

        {/* Ingredient Chips */}
        <div className="flex flex-wrap gap-3 mb-6 min-h-[40px]">
            <AnimatePresence>
                {ingredients.map(ing => (
                    <motion.div 
                        key={ing}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="bg-green-50 text-green-800 pl-3 pr-2 py-1.5 rounded-xl border border-green-100 flex items-center gap-2 font-medium shadow-sm hover:shadow-md transition-shadow"
                    >
                        <span className="text-xl">{getIngredientIcon(ing)}</span>
                        {ing}
                        <button onClick={() => removeIngredient(ing)} className="hover:bg-green-200 rounded-full p-0.5 transition-colors">
                            <X className="w-3.5 h-3.5" />
                        </button>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>

        {/* Input Field */}
        <div className="relative group mb-8">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Utensils className="h-5 w-5 text-gray-400 group-focus-within:text-primary transition-colors" />
            </div>
            <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder={isListening ? 'Listening... say your ingredients' : 'Type ingredient and press Enter (e.g. eggs, flour)'}
                className="w-full pl-12 pr-24 py-4 bg-white/50 border border-gray-200 rounded-2xl text-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all shadow-inner"
                disabled={isListening}
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              {/* Voice Input Button */}
              <button
                type="button"
                onClick={toggleListening}
                className={`p-2 rounded-xl transition-all ${
                  isListening
                    ? 'bg-red-500 text-white animate-pulse shadow-lg shadow-red-200'
                    : 'bg-blue-500 text-white hover:bg-blue-600 shadow-lg shadow-blue-200'
                }`}
                title={isListening ? 'Stop listening' : 'Voice input'}
              >
                {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
              {inputValue && (
                  <motion.button
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      onClick={() => addIngredient(inputValue)}
                      className="bg-primary text-white p-2 rounded-xl shadow-lg shadow-green-200 hover:bg-primary-dark transition-colors"
                  >
                      <Plus className="w-5 h-5" />
                  </motion.button>
              )}
            </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
             <div className="flex items-center gap-3 w-full md:w-auto">
                 <span className="text-gray-500 font-medium text-sm">Diet:</span>
                 <select
                    value={diet}
                    onChange={(e) => setDiet(e.target.value)}
                    className="px-4 py-2 bg-white/70 border-none rounded-xl text-gray-700 font-medium focus:ring-2 focus:ring-primary/30 cursor-pointer shadow-sm"
                 >
                    <option value="Any">Any Diet</option>
                    <option value="Veg">Vegetarian</option>
                    <option value="Vegan">Vegan</option>
                    <option value="Keto">Keto</option>
                    <option value="Paleo">Paleo</option>
                 </select>
             </div>

            <button
                onClick={handleGenerate}
                disabled={loading || ingredients.length === 0}
                className="w-full md:w-auto px-8 py-3.5 bg-gradient-to-r from-primary to-emerald-500 hover:from-primary-dark hover:to-emerald-600 text-white rounded-xl font-bold shadow-lg shadow-green-200 hover:shadow-green-300 transform transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
                {loading ? 'Cooking Magic...' : 'Generate Recipe ✨'}
            </button>
        </div>
      </motion.div>
      
      {/* Loading State - Frying Pan Animation */}
      {loading && (
          <div className="flex flex-col items-center justify-center py-12">
               <motion.div
                   animate={{ rotate: 360 }}
                   transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                   className="text-8xl mb-6 relative"
               >
                   🍳
               </motion.div>
               <h3 className="text-2xl font-bold text-gray-700">Whipping up something delicious...</h3>
               <p className="text-gray-500">AI represents the chef!</p>
          </div>
      )}

      {/* Result */}
      {generatedRecipe && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
             <div className="flex justify-between items-center mb-6 px-4">
                 <h2 className="text-2xl font-bold text-gray-800">Your Generated Recipe</h2>
                 <button onClick={() => setGeneratedRecipe(null)} className="text-gray-400 hover:text-gray-600 text-sm font-medium">Clear & Start Over</button>
             </div>
             
             <RecipeCard recipe={generatedRecipe} />
          </motion.div>
      )}

    </div>
  )
}
