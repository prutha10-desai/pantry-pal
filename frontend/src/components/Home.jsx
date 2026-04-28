import React, { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Box, 
  Search, 
  Bookmark, 
  LogOut, 
  Bell, 
  Plus, 
  ChevronRight,
  Settings,
  Menu,
  Minus,
  X,
  Info,
  UtensilsCrossed
} from 'lucide-react';
import UserProfileDropdown, { SettingsPanel, NotificationPanel } from './UserProfile';
import { CATEGORIES as PANTRY_CATEGORIES } from './IngredientsPage';
import RecipeModal from './RecipeModal';
import { getApiBase } from '../apiBase';

const API_BASE = getApiBase();

// ─── Category Items Data ────────────────────────────────────────────────────
const CATEGORY_ITEMS = {
  Spices: [
    { emoji: '🧄', name: 'Garlic' },
    { emoji: '🫚', name: 'Ginger' },
    { emoji: '🌶️', name: 'Chili Flakes' },
    { emoji: '🌿', name: 'Basil' },
    { emoji: '🧂', name: 'Salt' },
    { emoji: '🫙', name: 'Cumin' },
    { emoji: '🌱', name: 'Oregano' },
    { emoji: '⚫', name: 'Black Pepper' },
    { emoji: '🟡', name: 'Turmeric' },
    { emoji: '🟤', name: 'Cinnamon' },
  ],
  'Add-ons': [
    { emoji: '🧀', name: 'Cheese' },
    { emoji: '🍯', name: 'Honey' },
    { emoji: '🥜', name: 'Peanut Butter' },
    { emoji: '🍓', name: 'Strawberry Jam' },
    { emoji: '🥚', name: 'Eggs' },
    { emoji: '🧈', name: 'Butter' },
    { emoji: '🥒', name: 'Pickles' },
    { emoji: '🍋', name: 'Lemon Zest' },
    { emoji: '🌰', name: 'Walnuts' },
    { emoji: '🫐', name: 'Blueberry Jam' },
    { emoji: '🍄', name: 'Mushrooms' },
    { emoji: '🫒', name: 'Olives' },
    { emoji: '🍅', name: 'Tomato Paste' },
    { emoji: '🥛', name: 'Heavy Cream' },
    { emoji: '🧁', name: 'Whipped Cream' },
  ],
  Meats: [
    { emoji: '🥩', name: 'Beef Steak' },
    { emoji: '🍗', name: 'Chicken' },
    { emoji: '🌭', name: 'Beef Sausage' },
    { emoji: '🥓', name: 'Bacon' },
    { emoji: '🐟', name: 'Salmon' },
  ],
  Vegetables: [
    { emoji: '🥬', name: 'Spinach' },
    { emoji: '🥕', name: 'Carrot' },
    { emoji: '🧅', name: 'Onion' },
    { emoji: '🥦', name: 'Broccoli' },
    { emoji: '🍅', name: 'Tomato' },
    { emoji: '🥒', name: 'Cucumber' },
    { emoji: '🌽', name: 'Corn' },
    { emoji: '🍆', name: 'Eggplant' },
  ],
  Fruits: [
    { emoji: '🍉', name: 'Watermelon' },
    { emoji: '🍓', name: 'Strawberry' },
    { emoji: '🍇', name: 'Grapes' },
    { emoji: '🥑', name: 'Avocado' },
    { emoji: '🍊', name: 'Orange' },
    { emoji: '🍋', name: 'Lemon' },
    { emoji: '🍑', name: 'Peach' },
    { emoji: '🍒', name: 'Cherry' },
    { emoji: '🫐', name: 'Blueberry' },
    { emoji: '🍍', name: 'Pineapple' },
    { emoji: '🥭', name: 'Mango' },
    { emoji: '🍌', name: 'Banana' },
    { emoji: '🍎', name: 'Apple' },
    { emoji: '🍐', name: 'Pear' },
    { emoji: '🥝', name: 'Kiwi' },
    { emoji: '🍈', name: 'Melon' },
    { emoji: '🍏', name: 'Green Apple' },
    { emoji: '🍁', name: 'Pomegranate' },
    { emoji: '🫒', name: 'Olive' },
    { emoji: '🥥', name: 'Coconut' },
    { emoji: '🍄', name: 'Fig' },
  ],
  Sauces: [
    { emoji: '🥫', name: 'Tomato Sauce' },
    { emoji: '🍖', name: 'BBQ Sauce' },
    { emoji: '🌶️', name: 'Hot Sauce' },
    { emoji: '🫙', name: 'Soy Sauce' },
    { emoji: '🧄', name: 'Garlic Sauce' },
    { emoji: '🌿', name: 'Pesto' },
    { emoji: '🥗', name: 'Ranch' },
    { emoji: '🍋', name: 'Lemon Dressing' },
    { emoji: '🟡', name: 'Mustard' },
    { emoji: '🟠', name: 'Buffalo Sauce' },
    { emoji: '🟤', name: 'Worcestershire' },
    { emoji: '🫒', name: 'Chimichurri' },
    { emoji: '🍅', name: 'Marinara' },
  ],
};

// ─── Quantity Control ─────────────────────────────────────────────────────────
const QuantityControl = ({ value, onChange }) => (
  <div className="flex items-center gap-1">
    <button
      onClick={() => onChange(Math.max(0, value - 1))}
      className="w-7 h-7 rounded-full bg-gray-100 hover:bg-red-100 hover:text-red-500 flex items-center justify-center transition-colors text-gray-500 border border-gray-200"
    >
      <Minus className="w-3 h-3" />
    </button>
    <span className="w-6 text-center text-sm font-bold text-gray-700">{value}</span>
    <button
      onClick={() => onChange(Math.min(9, value + 1))}
      className="w-7 h-7 rounded-full bg-gray-100 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-colors text-gray-500 border border-gray-200"
    >
      <Plus className="w-3 h-3" />
    </button>
  </div>
);

// ─── Ingredient Dropdown Panel ────────────────────────────────────────────────
const IngredientDropdown = ({ category, quantities, onQuantityChange, onClose }) => {
  const items = CATEGORY_ITEMS[category] || [];
  return (
    <motion.div
      key={category}
      initial={{ opacity: 0, y: -10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.98 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="col-span-full bg-white/80 backdrop-blur-xl border border-white/60 rounded-3xl shadow-lift p-6 mb-2"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h4 className="text-lg font-bold text-gray-800">{category}</h4>
          <p className="text-xs text-gray-400 mt-0.5">{items.length} items available — adjust quantities</p>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Item Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {items.map((item) => {
          const key = `${category}:${item.name}`;
          const qty = quantities[key] ?? 0;
          return (
            <div
              key={item.name}
              className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-2xl border transition-all ${
                qty > 0
                  ? 'bg-primary/5 border-primary/30 shadow-sm'
                  : 'bg-white/60 border-white/70 hover:bg-white/80'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xl flex-shrink-0">{item.emoji}</span>
                <span className="text-xs font-semibold text-gray-700 truncate">{item.name}</span>
              </div>
              <QuantityControl
                value={qty}
                onChange={(v) => onQuantityChange(key, v)}
              />
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all duration-200 ${
      active 
        ? 'bg-primary/10 text-primary font-semibold shadow-sm' 
        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
    }`}
  >
    <Icon className={`w-5 h-5 ${active ? 'text-primary' : ''}`} />
    <span>{label}</span>
    {active && (
      <motion.div 
        layoutId="activeTab"
        className="ml-auto w-1.5 h-1.5 rounded-full bg-primary"
      />
    )}
  </button>
);

export default function Home({ user, currentPage, onNavigate, onLogout, onUserUpdate, quantities, children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [headerPanel, setHeaderPanel] = useState(null); // null | 'settings' | 'notifications'
  const headerPanelRef = useRef(null);

  // ─── Search state ────────────────────────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const searchRef = useRef(null);

  // Fetch saved recipes for search
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    axios.get(`${API_BASE}/my-recipes`, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setSavedRecipes(res.data.recipes || []))
      .catch(() => setSavedRecipes([]));
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
      if (headerPanelRef.current && !headerPanelRef.current.contains(e.target)) {
        setHeaderPanel(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Build pantry ingredient list from quantities (qty > 0)
  const pantryItems = React.useMemo(() => {
    if (!quantities) return [];
    const result = [];
    PANTRY_CATEGORIES.forEach(cat => {
      cat.items.forEach(item => {
        const key = `${cat.id}:${item.name}`;
        if (quantities[key] > 0) {
          result.push({ emoji: item.emoji, name: item.name, category: cat.name, qty: quantities[key] });
        }
      });
    });
    return result;
  }, [quantities]);

  // Filtered results based on query
  const searchResults = React.useMemo(() => {
    if (!searchQuery.trim()) return { ingredients: [], recipes: [] };
    const q = searchQuery.toLowerCase();
    const ingredients = pantryItems.filter(i =>
      i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)
    ).slice(0, 5);
    const recipes = savedRecipes.filter(r =>
      r.name.toLowerCase().includes(q) ||
      (r.ingredients && r.ingredients.some(ing => ing.toLowerCase().includes(q)))
    ).slice(0, 5);
    return { ingredients, recipes };
  }, [searchQuery, pantryItems, savedRecipes]);

  const hasResults = searchResults.ingredients.length > 0 || searchResults.recipes.length > 0;

  return (
    <div className="flex h-screen bg-transparent font-body text-gray-800 overflow-hidden backdrop-blur-sm">
      
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className={`${isSidebarOpen ? 'w-72' : 'w-20'} bg-white/80 backdrop-blur-xl border-r border-white/20 shadow-2xl z-20 transition-all duration-300 flex flex-col`}
      >
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-10 h-10 bg-gradient-to-tr from-primary to-emerald-400 rounded-xl flex items-center justify-center text-white shadow-lg shadow-green-200">
                <Box className="w-6 h-6" />
            </div>
            {isSidebarOpen && (
              <div>
                <h1 className="text-xl font-heading font-bold text-gray-900 leading-none">Pantry Pal</h1>
                <p className="text-xs text-primary font-medium">AI Kitchen Assistant</p>
              </div>
            )}
          </div>

          <nav className="space-y-2 flex-1">
            {isSidebarOpen && <p className="text-xs font-bold text-gray-400 mb-4 px-2 uppercase tracking-wider">Menu</p>}
            
            <SidebarItem 
              icon={LayoutDashboard} 
              label={isSidebarOpen ? "Dashboard" : ""} 
              active={currentPage === 'dashboard'} 
              onClick={() => onNavigate('dashboard')} 
            />
            <SidebarItem 
              icon={Box} 
              label={isSidebarOpen ? "Your Pantry" : ""} 
              active={currentPage === 'ingredients'} 
              onClick={() => onNavigate('ingredients')} 
            />
            <SidebarItem 
              icon={Search} 
              label={isSidebarOpen ? "Browse Recipes" : ""} 
              active={currentPage === 'browse'} 
              onClick={() => onNavigate('browse')} 
            />
            <SidebarItem 
              icon={Bookmark} 
              label={isSidebarOpen ? "Saved Recipes" : ""} 
              active={currentPage === 'saved'} 
              onClick={() => onNavigate('saved')} 
            />
          </nav>

          <div className="border-t border-gray-100 pt-6 mt-6">
            <button 
                onClick={onLogout} 
                className="flex items-center gap-3 w-full p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
            >
                <LogOut className="w-5 h-5" />
                {isSidebarOpen && <span className="font-medium">Logout</span>}
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 p-4 lg:p-8 overflow-y-auto h-full scrollbar-hide relative">
        {/* Header */}
        <header className="flex justify-between items-center mb-8 sticky top-0 z-10 py-2">
           <div className="flex items-center gap-4">
               <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 bg-white/50 backdrop-blur-md rounded-xl hover:bg-white/80 transition shadow-sm">
                   <Menu className="w-5 h-5 text-gray-600" />
               </button>
               <div ref={searchRef} className="hidden md:flex flex-col relative w-96">
                 <div className="backdrop-blur-md bg-white/60 rounded-xl shadow-sm border border-white/50 group focus-within:ring-2 ring-primary/20 transition-all flex items-center">
                    <div className="pl-3 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-gray-400 group-focus-within:text-primary transition-colors" />
                    </div>
                    <input 
                        type="text" 
                        value={searchQuery}
                        onChange={e => { setSearchQuery(e.target.value); setShowDropdown(true); }}
                        onFocus={() => setShowDropdown(true)}
                        className="block w-full pl-3 pr-3 py-2.5 bg-transparent border-none text-gray-900 placeholder-gray-400 focus:outline-none sm:text-sm" 
                        placeholder="Search recipes, ingredients..." 
                    />
                    {searchQuery && (
                      <button onClick={() => { setSearchQuery(''); setShowDropdown(false); }} className="pr-3 text-gray-400 hover:text-gray-600">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                 </div>
                 {/* Search Dropdown */}
                 <AnimatePresence>
                   {showDropdown && searchQuery.trim() && (
                     <motion.div
                       initial={{ opacity: 0, y: -8 }}
                       animate={{ opacity: 1, y: 0 }}
                       exit={{ opacity: 0, y: -8 }}
                       transition={{ duration: 0.15 }}
                       className="absolute top-full mt-2 w-full bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/60 overflow-hidden z-50"
                     >
                       {!hasResults ? (
                         <div className="px-4 py-6 text-center text-sm text-gray-400">No results found</div>
                       ) : (
                         <div className="max-h-80 overflow-y-auto">
                           {searchResults.ingredients.length > 0 && (
                             <div>
                               <p className="px-4 pt-3 pb-1 text-xs font-bold text-gray-400 uppercase tracking-wider">Pantry Ingredients</p>
                               {searchResults.ingredients.map((ing, i) => (
                                 <button
                                   key={i}
                                   onClick={() => { onNavigate('ingredients'); setShowDropdown(false); setSearchQuery(''); }}
                                   className="flex items-center gap-3 w-full px-4 py-2.5 hover:bg-primary/5 transition-colors text-left"
                                 >
                                   <span className="text-xl">{ing.emoji}</span>
                                   <div>
                                     <p className="text-sm font-semibold text-gray-800">{ing.name}</p>
                                     <p className="text-xs text-gray-400">{ing.category} · qty: {ing.qty}</p>
                                   </div>
                                 </button>
                               ))}
                             </div>
                           )}
                           {searchResults.recipes.length > 0 && (
                             <div>
                               <p className="px-4 pt-3 pb-1 text-xs font-bold text-gray-400 uppercase tracking-wider">Saved Recipes</p>
                               {searchResults.recipes.map((recipe, i) => (
                                 <button
                                   key={i}
                                   onClick={() => { setSelectedRecipe(recipe); setShowDropdown(false); setSearchQuery(''); }}
                                   className="flex items-center gap-3 w-full px-4 py-2.5 hover:bg-primary/5 transition-colors text-left"
                                 >
                                   <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                     <UtensilsCrossed className="w-4 h-4 text-primary" />
                                   </div>
                                   <div className="min-w-0">
                                     <p className="text-sm font-semibold text-gray-800 truncate">{recipe.name}</p>
                                     <p className="text-xs text-gray-400">{recipe.diet || 'Recipe'} · {recipe.level || ''}</p>
                                   </div>
                                 </button>
                               ))}
                             </div>
                           )}
                         </div>
                       )}
                     </motion.div>
                   )}
                 </AnimatePresence>
               </div>
           </div>

           <div ref={headerPanelRef} className="flex items-center gap-4">
                <button
                  onClick={() => onNavigate('about')}
                  className={`p-2.5 backdrop-blur-md rounded-xl transition-colors shadow-sm border border-white/50 ${
                    currentPage === 'about' ? 'bg-primary/10 text-primary' : 'bg-white/60 text-gray-500 hover:text-primary'
                  }`}
                >
                     <Info className="w-5 h-5" />
                </button>
                <div className="relative">
                  <button
                    onClick={() => setHeaderPanel(prev => prev === 'settings' ? null : 'settings')}
                    className={`p-2.5 backdrop-blur-md rounded-xl transition-colors shadow-sm border border-white/50 ${
                      headerPanel === 'settings' ? 'bg-primary/10 text-primary' : 'bg-white/60 text-gray-500 hover:text-primary'
                    }`}
                  >
                       <Settings className="w-5 h-5" />
                  </button>
                  <div className="absolute top-[calc(100%+10px)] right-0 z-50">
                    <AnimatePresence>
                      {headerPanel === 'settings' && (
                        <SettingsPanel onClose={() => setHeaderPanel(null)} />
                      )}
                    </AnimatePresence>
                  </div>
                </div>
                <div className="relative">
                  <button
                    onClick={() => setHeaderPanel(prev => prev === 'notifications' ? null : 'notifications')}
                    className={`p-2.5 backdrop-blur-md rounded-xl transition-colors relative shadow-sm border border-white/50 ${
                      headerPanel === 'notifications' ? 'bg-primary/10 text-primary' : 'bg-white/60 text-gray-500 hover:text-primary'
                    }`}
                  >
                       <Bell className="w-5 h-5" />
                       <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                  </button>
                  <div className="absolute top-[calc(100%+10px)] right-0 z-50">
                    <AnimatePresence>
                      {headerPanel === 'notifications' && (
                        <NotificationPanel onClose={() => setHeaderPanel(null)} />
                      )}
                    </AnimatePresence>
                  </div>
                </div>
                <UserProfileDropdown
                  user={user}
                  onLogout={onLogout}
                  onUserUpdate={onUserUpdate}
                />
           </div>
        </header>

        <div className="max-w-7xl mx-auto">
            {children}
        </div>
      </main>

      {/* Recipe Modal from search */}
      {selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </div>
  );
}

const StatCard = ({ icon, count, label, delay, isActive, onClick }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay * 0.1, duration: 0.5 }}
            whileHover={{ y: -5 }}
            onClick={onClick}
            className={`p-5 rounded-3xl shadow-soft border transition-all cursor-pointer group ${
                isActive
                    ? 'bg-primary/10 border-primary/40 shadow-lift ring-2 ring-primary/20'
                    : 'bg-white/70 backdrop-blur-md hover:shadow-lift border-white/50'
            }`}
        >
            <div className="flex justify-between items-start mb-4">
                <span className={`text-3xl font-bold transition-colors ${ isActive ? 'text-primary' : 'text-gray-800'}`}>{count}</span>
                <motion.span 
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: delay * 0.5 }}
                    className={`text-3xl filter drop-shadow-sm transition-transform ${ isActive ? 'scale-110' : 'group-hover:scale-110'}`}
                >
                    {icon}
                </motion.span>
            </div>
            <p className={`font-semibold text-sm transition-colors ${ isActive ? 'text-primary' : 'text-gray-600 group-hover:text-primary'}`}>{label}</p>
            {isActive && (
                <motion.div
                    layoutId="activeIndicator"
                    className="mt-2 h-0.5 bg-gradient-to-r from-primary to-emerald-400 rounded-full"
                />
            )}
        </motion.div>
    )
}

export function DashboardContent({ onNavigate, quantities: pantryQuantities }) {
    const [openCategory, setOpenCategory] = useState(null);
    const [quantities, setQuantities] = useState({});
    const [recentlyAdded, setRecentlyAdded] = useState([]);

    // Map dashboard labels to IngredientsPage category IDs
    const DASHBOARD_TO_PANTRY = {
      Spices: 'spices-herbs',
      'Add-ons': 'add-ons',
      Meats: 'meats',
      Vegetables: 'vegetables',
      Fruits: 'fruits',
      Sauces: 'sauces',
    };

    // Compute counts from pantry quantities
    const getCategoryCount = (dashLabel) => {
      const pantryId = DASHBOARD_TO_PANTRY[dashLabel];
      if (!pantryId || !pantryQuantities) return 0;
      return Object.entries(pantryQuantities).filter(
        ([key, val]) => key.startsWith(pantryId + ':') && val > 0
      ).length;
    };

    // Load recently added ingredients from localStorage
    useEffect(() => {
        const stored = localStorage.getItem('recentlyAddedIngredients');
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                // Sort by timestamp descending and take most recent 5
                const sorted = parsed.sort((a, b) => b.addedAt - a.addedAt).slice(0, 5);
                setRecentlyAdded(sorted);
            } catch (e) {
                setRecentlyAdded([]);
            }
        }
    }, []);

    const handleCategoryClick = (label) => {
        setOpenCategory(prev => (prev === label ? null : label));
    };

    const handleQuantityChange = (key, value) => {
        setQuantities(prev => ({ ...prev, [key]: value }));
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
        >
        {/* Hero Section */}
        <div className="flex justify-between items-end mb-10">
            <div>
                <motion.h2 
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="text-4xl font-heading font-bold text-gray-800 mb-2"
                >
                    Use <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-500 font-light">food</span>
                </motion.h2>
                <motion.h2 
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl font-heading font-bold text-gray-800 flex items-center gap-3"
                >
                    ingredients <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-500 font-light">wisely!</span> 
                    <motion.span 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="text-4xl ml-2"
                    >
                        🥦
                    </motion.span>
                </motion.h2>
                <p className="text-gray-500 mt-3 font-medium">Here are some of the ingredients you have available.</p>
            </div>
            
            <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate && onNavigate('ingredients')}
                className="bg-gradient-to-r from-primary to-green-500 text-white px-6 py-3.5 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-green-500/30 hover:shadow-green-500/50 transition-all border border-green-400"
            >
                <Plus className="w-5 h-5" />
                Add Ingredient
            </motion.button>
        </div>

        {/* Stats Grid + Dropdown */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-2">
            <StatCard icon="🧄" count={getCategoryCount('Spices')}      label="Spices"      delay={1} isActive={openCategory === 'Spices'}      onClick={() => handleCategoryClick('Spices')} />
            <StatCard icon="🧀" count={getCategoryCount('Add-ons')}     label="Add-ons"     delay={2} isActive={openCategory === 'Add-ons'}     onClick={() => handleCategoryClick('Add-ons')} />
            <StatCard icon="🍖" count={getCategoryCount('Meats')}       label="Meats"       delay={3} isActive={openCategory === 'Meats'}       onClick={() => handleCategoryClick('Meats')} />
            <StatCard icon="🥬" count={getCategoryCount('Vegetables')}  label="Vegetables"  delay={4} isActive={openCategory === 'Vegetables'}  onClick={() => handleCategoryClick('Vegetables')} />
            <StatCard icon="🍉" count={getCategoryCount('Fruits')}      label="Fruits"      delay={5} isActive={openCategory === 'Fruits'}      onClick={() => handleCategoryClick('Fruits')} />
            <StatCard icon="🥫" count={getCategoryCount('Sauces')}      label="Sauces"      delay={6} isActive={openCategory === 'Sauces'}      onClick={() => handleCategoryClick('Sauces')} />

            {/* Dropdown panel — spans full row */}
            <AnimatePresence>
              {openCategory && (
                <IngredientDropdown
                  category={openCategory}
                  quantities={quantities}
                  onQuantityChange={handleQuantityChange}
                  onClose={() => setOpenCategory(null)}
                />
              )}
            </AnimatePresence>
        </div>
        {/* spacer so dropdown doesn't collapse later sections */}
        <div className="mb-8" />

        {/* Content Columns using Masonry-like grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
             {/* Will Expire Section */}
            <div className="lg:col-span-7">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                            Expiring Soon <span className="text-xl">⚠️</span>
                        </h3>
                        <p className="text-sm text-gray-500">Prioritize these ingredients</p>
                    </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Expire/Beef Card */}
                    <div className="bg-white/80 backdrop-blur shadow-sm p-5 rounded-3xl hover:shadow-lift transition-all border border-white/50 group relative overflow-hidden">
                         <div className="absolute top-0 right-0 w-24 h-24 bg-red-100 rounded-bl-full -mr-4 -mt-4 opacity-50 group-hover:scale-110 transition-transform"></div>
                         <div className="mb-4 relative z-10 w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-2xl shadow-inner">🥩</div>
                         
                         <h4 className="font-bold text-gray-800">Beef Steak</h4>
                         <p className="text-xs text-gray-500 mb-3">Meats • 2 slices</p>
                         
                         <div className="flex items-center gap-1.5 text-xs font-semibold text-orange-600 bg-orange-50 px-2 py-1 rounded-lg w-fit mb-4 border border-orange-100">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
                            2 days left
                         </div>
                    </div>

                    {/* Expire/Avocado Card */}
                    <div className="bg-white/80 backdrop-blur shadow-sm p-5 rounded-3xl hover:shadow-lift transition-all border border-white/50 group relative overflow-hidden">
                         <div className="absolute top-0 right-0 w-24 h-24 bg-green-100 rounded-bl-full -mr-4 -mt-4 opacity-50 group-hover:scale-110 transition-transform"></div>
                         <div className="mb-4 relative z-10 w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-2xl shadow-inner">🥑</div>
                         
                         <h4 className="font-bold text-gray-800">Avocado</h4>
                         <p className="text-xs text-gray-500 mb-3">Fruits • 4 items</p>
                         
                         <div className="flex items-center gap-1.5 text-xs font-semibold text-yellow-600 bg-yellow-50 px-2 py-1 rounded-lg w-fit mb-4 border border-yellow-100">
                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                            5 days left
                         </div>
                    </div>
                </div>
            </div>

            {/* Newly Purchased Section */}
            <div className="lg:col-span-5">
                 <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-xl font-bold text-gray-800">Recently Added</h3>
                        <p className="text-sm text-gray-500">New arrivals in your pantry</p>
                    </div>
                </div>

                <div className="space-y-4">
                     {recentlyAdded.length > 0 ? (
                        recentlyAdded.map((item, i) => (
                         <div key={i} className="bg-white/60 backdrop-blur-sm p-4 rounded-2xl flex items-center gap-4 hover:shadow-md transition-all border border-white/50 cursor-pointer group hover:bg-white/80">
                            <div className={`w-12 h-12 ${item.bg || 'bg-gray-50'} rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shadow-sm`}>{item.emoji}</div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-800">{item.name}</h4>
                                <p className="text-xs text-gray-500">{item.category} • {item.qty} {item.qty === 1 ? 'item' : 'items'}</p>
                            </div>
                            <button className="p-2 text-gray-300 group-hover:text-primary transition-colors">
                                <ChevronRight className="w-5 h-5" />
                            </button>
                         </div>
                        ))
                     ) : (
                        <div className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-white/50 text-center">
                            <div className="text-4xl mb-3">🥗</div>
                            <p className="text-gray-500 font-medium mb-4">Add ingredients to your pantry</p>
                            <button
                                onClick={() => onNavigate && onNavigate('ingredients')}
                                className="bg-gradient-to-r from-primary to-green-500 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all"
                            >
                                <Plus className="w-4 h-4 inline mr-1.5 -mt-0.5" />
                                Add Ingredients
                            </button>
                        </div>
                     )}
                </div>
            </div>
        </div>
        </motion.div>
    )
}
