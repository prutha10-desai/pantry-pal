import { useState, useEffect } from 'react';
import axios from 'axios';
import RecipeModal from './RecipeModal';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ChefHat, Clock, Flame, Heart, Trash2, ArrowRight } from 'lucide-react';
import { getApiBase } from '../apiBase';

const API_BASE = getApiBase();

const SavedRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Filters
  const [selectedDiet, setSelectedDiet] = useState('Any');
  const [selectedLevel, setSelectedLevel] = useState('Any');
  const [searchIngredient, setSearchIngredient] = useState('');
  
  // Modal
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  useEffect(() => {
    fetchRecipes();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [recipes, selectedDiet, selectedLevel, searchIngredient]);

  const fetchRecipes = async () => {
    try {
      setLoading(true);
      setError('');
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_BASE}/my-recipes`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRecipes(response.data.recipes);
    } catch (err) {
      console.error('Error fetching recipes:', err);
      setError('Failed to load recipes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...recipes];

    // Diet filter
    if (selectedDiet !== 'Any') {
      filtered = filtered.filter(r => r.diet === selectedDiet);
    }

    // Level filter
    if (selectedLevel !== 'Any') {
      filtered = filtered.filter(r => r.level === selectedLevel);
    }

    // Ingredient search
    if (searchIngredient.trim()) {
      const searchLower = searchIngredient.toLowerCase();
      filtered = filtered.filter(r =>
        r.name.toLowerCase().includes(searchLower) ||
        r.ingredients.some(ing => ing.toLowerCase().includes(searchLower))
      );
    }

    setFilteredRecipes(filtered);
  };

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const closeModal = () => {
    setSelectedRecipe(null);
  };

  // Function to delete recipe (UI only for now unless endpoint exists)
  const deleteRecipe = (e, id) => {
      e.stopPropagation();
      // Implement delete logic here if API supports it
      alert("Delete functionality coming soon!");
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
            <div>
                 <h1 className="text-4xl font-heading font-bold text-gray-800 mb-2">My Cookbook</h1>
                 <p className="text-gray-500">Your collection of AI-generated culinary masterpieces.</p>
            </div>
            
            <div className="relative group w-full md:w-auto">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                     <Search className="h-4 w-4 text-gray-400 group-focus-within:text-primary transition-colors" />
                </div>
                <input 
                    type="text" 
                    placeholder="Search recipes..." 
                    value={searchIngredient}
                    onChange={(e) => setSearchIngredient(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-white/60 border border-white/40 focus:bg-white text-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 w-full md:w-64 transition-all shadow-sm"
                />
            </div>
        </div>

        {/* Filters Bar */}
        <div className="flex flex-wrap gap-3 mb-8">
            <div className="flex items-center gap-2 bg-white/50 px-3 py-1.5 rounded-lg border border-white/30 text-sm text-gray-600">
                <Filter className="w-3 h-3" /> Filters:
            </div>
            {['Any', 'Veg', 'Vegan', 'Keto', 'Protein'].map(diet => (
                <button
                    key={diet}
                    onClick={() => setSelectedDiet(diet)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${selectedDiet === diet ? 'bg-primary text-white shadow-md shadow-green-200' : 'bg-white/40 text-gray-600 hover:bg-white hover:text-primary'}`}
                >
                    {diet === 'Any' ? 'All Diets' : diet}
                </button>
            ))}
             <div className="w-px h-6 bg-gray-300 mx-2 hidden md:block"></div>
             {['Any', 'Easy', 'Medium', 'Hard'].map(level => (
                <button
                    key={level}
                    onClick={() => setSelectedLevel(level)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${selectedLevel === level ? 'bg-orange-400 text-white shadow-md shadow-orange-200' : 'bg-white/40 text-gray-600 hover:bg-white hover:text-orange-500'}`}
                >
                    {level === 'Any' ? 'All Levels' : level}
                </button>
            ))}
        </div>

        {/* Loading / Error States */}
        {loading && (
            <div className="text-center py-20">
                <div className="animate-spin text-4xl mb-4">🍳</div>
                <p className="text-gray-500 font-medium">Loading your recipes...</p>
            </div>
        )}

        {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 mb-8 flex items-center justify-center gap-2">
                <span className="font-bold">Error:</span> {error}
            </div>
        )}

        {/* Masonry-ish Grid */}
        {!loading && !error && (
            <motion.div 
                variants={container}
                initial="hidden"
                animate="show"
                className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
            >
                {filteredRecipes.length === 0 ? (
                    <div className="col-span-full text-center py-20 bg-white/30 rounded-3xl border border-dashed border-gray-300">
                        <p className="text-gray-500 text-lg mb-2">No recipes found 🍃</p>
                        <p className="text-sm text-gray-400">Try adjusting your filters or generating new ones!</p>
                    </div>
                ) : (
                    filteredRecipes.map((recipe, index) => (
                        <motion.div
                            key={recipe._id || index}
                            variants={item}
                            whileHover={{ y: -5, scale: 1.01 }}
                            onClick={() => handleRecipeClick(recipe)}
                            className="break-inside-avoid bg-white/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-white/50 group cursor-pointer"
                        >
                            <div className="h-32 bg-gradient-to-br from-green-50 to-emerald-100 relative p-4 flex items-center justify-center overflow-hidden">
                                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
                                <span className="text-6xl drop-shadow filter transform group-hover:scale-110 transition-transform duration-300">🥗</span>
                                
                                <button 
                                    onClick={(e) => deleteRecipe(e, recipe._id)}
                                    className="absolute top-2 right-2 p-1.5 bg-white/50 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                            
                            <div className="p-5">
                                <h3 className="text-xl font-heading font-bold text-gray-800 mb-2 leading-tight group-hover:text-primary transition-colors">
                                    {recipe.name}
                                </h3>
                                
                                <div className="flex gap-2 mb-4 text-xs font-bold uppercase tracking-wider text-gray-500">
                                     <span className="bg-gray-100 px-2 py-1 rounded flex items-center gap-1">
                                        <Clock className="w-3 h-3" /> {recipe.time}
                                     </span>
                                     <span className="bg-gray-100 px-2 py-1 rounded flex items-center gap-1">
                                        <Flame className="w-3 h-3" /> {recipe.calories}
                                     </span>
                                </div>

                                <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                                    {recipe.instructions ? (typeof recipe.instructions === 'string' ? recipe.instructions : 'Delicious instructions waiting for you...') : 'No instructions available.'}
                                </p>

                                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                     <div className="flex -space-x-2 overflow-hidden">
                                        {(recipe.ingredients || []).slice(0, 3).map((ing, i) => (
                                            <div key={i} className="bg-gray-200 border-2 border-white w-6 h-6 rounded-full flex items-center justify-center text-[10px]" title={ing}>
                                                •
                                            </div>
                                        ))}
                                        {(recipe.ingredients || []).length > 3 && (
                                            <div className="bg-gray-100 border-2 border-white w-6 h-6 rounded-full flex items-center justify-center text-[8px] font-bold text-gray-500">
                                                +{recipe.ingredients.length - 3}
                                            </div>
                                        )}
                                     </div>
                                     <span className="text-primary text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                         View Recipe <ArrowRight className="w-3 h-3" />
                                     </span>
                                </div>
                            </div>
                        </motion.div>
                    ))
                )}
            </motion.div>
        )}

      </div>

      <RecipeModal recipe={selectedRecipe} onClose={closeModal} />
      
    </div>
  );
};

export default SavedRecipes;
