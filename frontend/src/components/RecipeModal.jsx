import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Clock, ChefHat, Flame, ExternalLink, Share2, Timer, Award } from 'lucide-react'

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
          className="absolute inset-0 bg-black/40 backdrop-blur-sm cursor-pointer"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-4xl bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col md:flex-row border border-white/50"
        >
          {/* Left Side - Image/Summary */}
          <div className="w-full md:w-1/3 bg-gradient-to-br from-emerald-50 to-teal-100 relative p-8 flex flex-col items-center justify-center text-center overflow-hidden">
             
             {/* Decorative Circles */}
             <div className="absolute top-0 left-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2"></div>
             <div className="absolute bottom-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

             <motion.div 
                animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="text-9xl mb-6 relative z-10 drop-shadow-2xl"
             >
                🍲
             </motion.div>
             
             <h2 className="text-2xl font-heading font-bold text-gray-800 mb-4 relative z-10 leading-tight">
               {recipe.name}
             </h2>

             {/* Quick Stats */}
             <div className="flex flex-wrap gap-2 justify-center relative z-10 w-full mb-6">
                 <div className="bg-white/60 backdrop-blur-sm px-3 py-2 rounded-xl flex flex-col items-center w-20 shadow-sm border border-white/40">
                    <Timer className="w-4 h-4 text-emerald-600 mb-1" />
                    <span className="text-xs font-bold text-gray-700">{recipe.time || '30m'}</span>
                 </div>
                 <div className="bg-white/60 backdrop-blur-sm px-3 py-2 rounded-xl flex flex-col items-center w-20 shadow-sm border border-white/40">
                    <Award className="w-4 h-4 text-orange-500 mb-1" />
                    <span className="text-xs font-bold text-gray-700">{recipe.level || 'Easy'}</span>
                 </div>
                 <div className="bg-white/60 backdrop-blur-sm px-3 py-2 rounded-xl flex flex-col items-center w-20 shadow-sm border border-white/40">
                    <Flame className="w-4 h-4 text-red-500 mb-1" />
                    <span className="text-xs font-bold text-gray-700">{recipe.calories || '450'}</span>
                    <span className="text-[10px] text-gray-500">kcal</span>
                 </div>
             </div>
             
             <button className="w-full py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-emerald-200 hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2 relative z-10">
                 <Share2 className="w-4 h-4" /> Share Recipe
             </button>
        </div>

        {/* Right Side - Details */}
        <div className="flex-1 p-8 overflow-y-auto custom-scrollbar bg-white/80">
            <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 p-2 rounded-full transition-colors z-20"
            >
                <X className="w-5 h-5" />
            </button>

            <div className="space-y-8">
                {/* Ingredients Section */}
                <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2 border-b border-gray-100 pb-2">
                        <span className="w-8 h-8 rounded-lg bg-green-100 text-green-700 flex items-center justify-center text-lg">🥕</span>
                        Ingredients
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {(recipe.ingredients || []).map((ing, idx) => (
                            <li key={idx} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors group">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 group-hover:bg-primary transition-colors"></span>
                                <span className="text-gray-600 text-sm font-medium group-hover:text-gray-900">{ing}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Instructions Section */}
                <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2 border-b border-gray-100 pb-2">
                        <span className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center text-lg">📝</span>
                        Instructions
                    </h3>
                    <div className="space-y-4">
                         {steps.map((step, idx) => (
                            <div key={idx} className="flex gap-4 group">
                                <div className="flex-shrink-0 w-8 h-8 bg-gray-100 text-gray-500 font-bold rounded-full flex items-center justify-center text-sm group-hover:bg-primary group-hover:text-white transition-colors">
                                    {idx + 1}
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed pt-1.5 group-hover:text-gray-900 transition-colors">{step}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>

      </motion.div>
      </div>
    </AnimatePresence>
  )
}
