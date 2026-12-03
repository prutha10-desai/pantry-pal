import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Flame, Share2, Timer, Award, ChefHat, Carrot, ListOrdered } from 'lucide-react'
import { Button, IconButton, Sticker } from './ui'

const STEP_TONES = ['bg-saffron', 'bg-pistachio', 'bg-blush', 'bg-mint', 'bg-butter']

// Helper for splitting instructions if stored as string
const getSteps = (recipe) => {
  if (Array.isArray(recipe.steps) && recipe.steps.length > 0) return recipe.steps;
  if (typeof recipe.instructions === 'string') {
    return recipe.instructions.split('.').filter(s => s.trim().length > 0);
  }
  return ["Follow standard cooking procedures."];
}

export default function RecipeModal({ recipe, onClose }) {
  if (!recipe) return null;

  const steps = getSteps(recipe);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 cursor-pointer bg-ink/60"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="recipe-modal-title"
          className="relative flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-[32px] border-2 border-ink bg-paper text-ink shadow-hard-xl md:flex-row"
        >
          {/* Left Side - Summary */}
          <div className="relative flex w-full flex-col items-center justify-center overflow-hidden border-b-2 border-ink bg-pistachio bg-dots bg-dots p-8 text-center md:w-1/3 md:border-b-0 md:border-r-2">
             <Sticker icon={ChefHat} tone="bg-saffron" size="xl" className="mb-6 -rotate-6" />

             <h2 id="recipe-modal-title" className="mb-5 font-display text-3xl font-black leading-tight tracking-headline">
               {recipe.name}
             </h2>

             {/* Quick Stats */}
             <div className="mb-6 flex w-full flex-wrap justify-center gap-2">
                 <div className="flex w-20 flex-col items-center rounded-2xl border-2 border-ink bg-paper px-2 py-2">
                    <Timer strokeWidth={1.75} className="mb-1 h-4 w-4" aria-hidden="true" />
                    <span className="text-xs font-bold">{recipe.time || '30m'}</span>
                 </div>
                 <div className="flex w-20 flex-col items-center rounded-2xl border-2 border-ink bg-paper px-2 py-2">
                    <Award strokeWidth={1.75} className="mb-1 h-4 w-4" aria-hidden="true" />
                    <span className="text-xs font-bold">{recipe.level || 'Easy'}</span>
                 </div>
                 <div className="flex w-20 flex-col items-center rounded-2xl border-2 border-ink bg-paper px-2 py-2">
                    <Flame strokeWidth={1.75} className="mb-1 h-4 w-4" aria-hidden="true" />
                    <span className="text-xs font-bold">{recipe.calories || '450'}</span>
                    <span className="font-mono text-[10px] text-muted">kcal</span>
                 </div>
             </div>

             <Button variant="secondary" className="w-full">
                 <Share2 strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" /> Share Recipe
             </Button>
        </div>

        {/* Right Side - Details */}
        <div className="custom-scrollbar flex-1 overflow-y-auto p-6 sm:p-8">
            <IconButton label="Close recipe" onClick={onClose} className="absolute right-4 top-4 z-20" tone="bg-paper hover:bg-cream">
                <X strokeWidth={1.75} className="h-5 w-5" />
            </IconButton>

            <div className="space-y-8">
                {/* Ingredients Section */}
                <div>
                    <h3 className="mb-4 flex items-center gap-3 border-b-2 border-ink pb-3 font-display text-2xl font-black tracking-headline">
                        <Sticker icon={Carrot} tone="bg-mint" size="sm" />
                        Ingredients
                    </h3>
                    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {(recipe.ingredients || []).map((ing, idx) => (
                            <li key={idx} className="flex items-center gap-3 rounded-full border-2 border-ink bg-white px-4 py-2">
                                <span className="h-2.5 w-2.5 shrink-0 rounded-full border-2 border-ink bg-pistachio" aria-hidden="true"></span>
                                <span className="text-sm font-medium">{ing}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Instructions Section */}
                <div>
                    <h3 className="mb-4 flex items-center gap-3 border-b-2 border-ink pb-3 font-display text-2xl font-black tracking-headline">
                        <Sticker icon={ListOrdered} tone="bg-butter" size="sm" />
                        Instructions
                    </h3>
                    <ol className="space-y-4">
                         {steps.map((step, idx) => (
                            <li key={idx} className="flex gap-4">
                                <span className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border-2 border-ink font-mono text-sm font-medium ${STEP_TONES[idx % STEP_TONES.length]}`}>
                                    {idx + 1}
                                </span>
                                <p className="pt-1.5 text-sm leading-relaxed">{step}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </div>

      </motion.div>
      </div>
    </AnimatePresence>
  )
}
