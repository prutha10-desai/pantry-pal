import { useState, useEffect } from 'react';
import axios from 'axios';
import RecipeModal from './RecipeModal';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChefHat, Clock, Flame, Trash2, ArrowRight, BookmarkCheck, Salad, Soup, CookingPot, Sparkles, AlertCircle, Leaf, Award } from 'lucide-react';
import { getApiBase } from '../apiBase';
import { Button, Input, Accent, Sticker, FilterChip, Notice } from './ui';

const CARD_TONES = ['bg-pistachio', 'bg-butter', 'bg-blush', 'bg-mint'];
const CARD_ICONS = [ChefHat, Salad, Soup, CookingPot];

const API_BASE = getApiBase();

const SavedRecipes = ({ onNavigate }) => {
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

  const fade = {
    hidden: { opacity: 0 },
    show: { opacity: 1 }
  };

  return (
    <div className="pb-20">
      <div className="mx-auto max-w-7xl">

        {/* Header Section */}
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
                 <h1 className="headline text-[clamp(40px,5vw,64px)]">
                   My <Accent>cookbook.</Accent>
                 </h1>
                 <p className="mt-3 text-muted">Your collection of AI-generated culinary masterpieces.</p>
            </div>

            <Input
                label="Search recipes"
                hideLabel
                pill
                type="text"
                placeholder="Search recipes..."
                value={searchIngredient}
                onChange={(e) => setSearchIngredient(e.target.value)}
                leading={<Search strokeWidth={1.75} className="h-4 w-4" />}
                className="w-full md:w-72"
            />
        </div>

        {/* Filters */}
        <div className="mb-6 space-y-4 rounded-[24px] border-2 border-ink bg-paper p-5 shadow-hard">
            <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter by diet">
                <span className="mono-label mr-1 inline-flex min-w-[4.5rem] items-center gap-1.5 text-muted">
                  <Leaf strokeWidth={1.75} className="h-3.5 w-3.5" aria-hidden="true" /> Diet
                </span>
                {['Any', 'Veg', 'Vegan', 'Keto', 'Protein'].map(diet => (
                    <FilterChip
                        key={diet}
                        kind="diet"
                        pressed={selectedDiet === diet}
                        onClick={() => setSelectedDiet(diet)}
                    >
                        {diet === 'Any' ? 'All Diets' : diet}
                    </FilterChip>
                ))}
            </div>
            <div className="h-0.5 bg-ink/10" />
            <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter by level">
                <span className="mono-label mr-1 inline-flex min-w-[4.5rem] items-center gap-1.5 text-muted">
                  <Award strokeWidth={1.75} className="h-3.5 w-3.5" aria-hidden="true" /> Level
                </span>
                {['Any', 'Easy', 'Medium', 'Hard'].map(level => (
                    <FilterChip
                        key={level}
                        kind="level"
                        pressed={selectedLevel === level}
                        onClick={() => setSelectedLevel(level)}
                    >
                        {level === 'Any' ? 'All Levels' : level}
                    </FilterChip>
                ))}
            </div>
        </div>

        {!loading && !error && (
            <p className="mono-label mb-5 text-muted" role="status">
                {filteredRecipes.length} {filteredRecipes.length === 1 ? 'recipe' : 'recipes'}
            </p>
        )}

        {/* Loading / Error States */}
        {loading && (
            <div className="py-20 text-center" role="status">
                <Sticker icon={CookingPot} tone="bg-saffron" size="lg" className="mb-4 motion-safe:animate-bounce" />
                <p className="font-medium text-muted">Loading your recipes...</p>
            </div>
        )}

        {error && (
            <Notice icon={AlertCircle} className="mb-8">
                <span className="font-bold">Error:</span> {error}
            </Notice>
        )}

        {/* Grid */}
        {!loading && !error && (
            filteredRecipes.length === 0 ? (
                <div className="rounded-[28px] border-2 border-dashed border-ink bg-paper px-6 py-16 text-center">
                    <span className="inline-block -rotate-3 rounded-full border-2 border-ink bg-saffron px-5 py-2 font-mono text-sm font-medium uppercase tracking-[0.14em] shadow-hard">
                        Hmm, nothing here ✦
                    </span>
                    <p className="mt-6 text-lg font-semibold">No recipes found</p>
                    <p className="mt-1 text-sm text-muted">Try adjusting your filters or generating new ones!</p>
                    {onNavigate && (
                        <Button className="mt-6" onClick={() => onNavigate('browse')}>
                            <Sparkles strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                            Generate a recipe
                        </Button>
                    )}
                </div>
            ) : (
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
                {filteredRecipes.map((recipe, index) => {
                    const CardIcon = CARD_ICONS[index % CARD_ICONS.length];
                    return (
                        <motion.article
                            key={recipe._id || index}
                            variants={fade}
                            onClick={() => handleRecipeClick(recipe)}
                            className="group flex cursor-pointer flex-col overflow-hidden rounded-[26px] border-2 border-ink bg-paper shadow-hard transition-shadow duration-150 hover:shadow-hard-lg"
                        >
                            <div className={`relative flex h-36 items-center justify-center border-b-2 border-ink ${CARD_TONES[index % CARD_TONES.length]}`}>
                                <Sticker icon={CardIcon} tone="bg-paper" size="lg" className={index % 2 ? 'rotate-6' : '-rotate-6'} />

                                <span
                                    className="absolute left-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-saffron shadow-sticker"
                                    role="img"
                                    aria-label="Saved"
                                    title="Saved to your cookbook"
                                >
                                    <BookmarkCheck strokeWidth={1.75} className="h-5 w-5" />
                                </span>

                                <button
                                    type="button"
                                    onClick={(e) => deleteRecipe(e, recipe._id)}
                                    aria-label={`Delete ${recipe.name}`}
                                    className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-paper transition-colors hover:bg-blush"
                                >
                                    <Trash2 strokeWidth={1.75} className="h-4 w-4" />
                                </button>
                            </div>

                            <div className="flex flex-1 flex-col p-5">
                                <h3 className="font-display text-2xl font-black leading-tight tracking-headline">
                                    {recipe.name}
                                </h3>

                                <div className="mb-4 mt-3 flex flex-wrap gap-2">
                                     <span className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-butter px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase">
                                        <Clock strokeWidth={1.75} className="h-3 w-3" aria-hidden="true" /> {recipe.time}
                                     </span>
                                     <span className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-blush px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase">
                                        <Flame strokeWidth={1.75} className="h-3 w-3" aria-hidden="true" /> {recipe.calories}
                                     </span>
                                </div>

                                <p className="mb-4 line-clamp-3 text-sm text-muted">
                                    {recipe.instructions ? (typeof recipe.instructions === 'string' ? recipe.instructions : 'Delicious instructions waiting for you...') : 'No instructions available.'}
                                </p>

                                <div className="mt-auto flex items-center justify-between border-t-2 border-ink/10 pt-4">
                                     <span className="mono-label text-[10px] text-muted">
                                        {(recipe.ingredients || []).length} ingredients
                                     </span>
                                     <button
                                        type="button"
                                        onClick={(e) => { e.stopPropagation(); handleRecipeClick(recipe); }}
                                        className="inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline"
                                     >
                                         View Recipe <ArrowRight strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                                     </button>
                                </div>
                            </div>
                        </motion.article>
                    );
                })}
            </motion.div>
            )
        )}

      </div>

      <RecipeModal recipe={selectedRecipe} onClose={closeModal} />

    </div>
  );
};

export default SavedRecipes;
