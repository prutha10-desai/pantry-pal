import React, { useState, useEffect, useRef } from 'react';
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
  UtensilsCrossed,
  Sparkles,
  ArrowRight,
  Beef,
  Apple,
  Sun,
  Leaf,
  Salad
} from 'lucide-react';
import UserProfileDropdown, { SettingsPanel, NotificationPanel } from './UserProfile';
import { CATEGORIES as PANTRY_CATEGORIES } from './IngredientsPage';
import RecipeModal from './RecipeModal';
import { getApiBase } from '../apiBase';
import {
  Button, IconButton, Sticker, ExpiryTag, Accent, Logo, getCategoryVisual, getCategoryVisualByName,
} from './ui';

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

// Dashboard tile label → IngredientsPage category id (also used for counts)
const DASHBOARD_TO_PANTRY = {
  Spices: 'spices-herbs',
  'Add-ons': 'add-ons',
  Meats: 'meats',
  Vegetables: 'vegetables',
  Fruits: 'fruits',
  Sauces: 'sauces',
};

const TILE_TONES = {
  Spices: 'bg-mint',
  'Add-ons': 'bg-butter',
  Meats: 'bg-blush',
  Vegetables: 'bg-pistachio',
  Fruits: 'bg-butter',
  Sauces: 'bg-blush',
};

// Display-only: the same two hard-coded "expiring" items as before.
const EXPIRING_ITEMS = [
  { icon: Beef, tone: 'bg-blush', name: 'Beef Steak', sub: 'Meats • 2 slices', days: 2 },
  { icon: Apple, tone: 'bg-pistachio', name: 'Avocado', sub: 'Fruits • 4 items', days: 5 },
];

// ─── Quantity Control ─────────────────────────────────────────────────────────
const QuantityControl = ({ value, onChange, itemName }) => (
  <div className="flex items-center gap-1">
    <button
      type="button"
      aria-label={`Decrease ${itemName}`}
      onClick={() => onChange(Math.max(0, value - 1))}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-white transition-colors hover:bg-blush"
    >
      <Minus strokeWidth={1.75} className="h-4 w-4" />
    </button>
    <span className="w-6 text-center font-mono text-sm font-medium">{value}</span>
    <button
      type="button"
      aria-label={`Increase ${itemName}`}
      onClick={() => onChange(Math.min(9, value + 1))}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-white transition-colors hover:bg-pistachio"
    >
      <Plus strokeWidth={1.75} className="h-4 w-4" />
    </button>
  </div>
);

// ─── Ingredient Dropdown Panel ────────────────────────────────────────────────
const IngredientDropdown = ({ category, quantities, onQuantityChange, onClose }) => {
  const items = CATEGORY_ITEMS[category] || [];
  const visual = getCategoryVisual(DASHBOARD_TO_PANTRY[category]);
  return (
    <motion.div
      key={category}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="col-span-full mb-2 rounded-[28px] border-2 border-ink bg-paper p-5 shadow-hard-lg sm:p-6"
    >
      {/* Header */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Sticker icon={visual.icon} tone={TILE_TONES[category] || visual.tone} size="md" />
          <div>
            <h3 className="font-display text-2xl font-black tracking-headline">{category}</h3>
            <p className="mono-label mt-0.5 text-muted">{items.length} items available — adjust quantities</p>
          </div>
        </div>
        <IconButton label={`Close ${category}`} onClick={onClose} tone="bg-paper hover:bg-cream">
          <X strokeWidth={1.75} className="h-4 w-4" />
        </IconButton>
      </div>

      {/* Item Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((item) => {
          const key = `${category}:${item.name}`;
          const qty = quantities[key] ?? 0;
          return (
            <div
              key={item.name}
              className={`flex items-center justify-between gap-2 rounded-full border-2 border-ink py-1 pl-4 pr-1 transition-colors ${
                qty > 0 ? 'bg-pistachio' : 'bg-white'
              }`}
            >
              <span className="min-w-0 truncate text-sm font-semibold">{item.name}</span>
              <QuantityControl
                value={qty}
                itemName={item.name}
                onChange={(v) => onQuantityChange(key, v)}
              />
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

const SidebarItem = ({ icon: Icon, label, showLabel, active, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-current={active ? 'page' : undefined}
    aria-label={showLabel ? undefined : label}
    title={showLabel ? undefined : label}
    className={`flex min-h-[48px] w-full items-center gap-3 rounded-full border-2 text-[15px] font-semibold transition-colors ${
      showLabel ? 'px-4' : 'justify-center px-0'
    } ${
      active
        ? 'border-cream bg-saffron text-ink shadow-hard-cream'
        : 'border-transparent text-cream/85 hover:bg-cream/10 hover:text-cream'
    }`}
  >
    <Icon strokeWidth={1.75} className="h-5 w-5 shrink-0" />
    {showLabel && <span>{label}</span>}
  </button>
);

export default function Home({ user, currentPage, onNavigate, onLogout, onUserUpdate, quantities, children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // desktop: expanded vs collapsed
  const [isDrawerOpen, setIsDrawerOpen] = useState(false); // below 1024px: off-canvas drawer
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

  // Drawer: close on Escape
  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setIsDrawerOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isDrawerOpen]);

  const toggleMenu = () => {
    if (window.matchMedia('(min-width: 1024px)').matches) setIsSidebarOpen(v => !v);
    else setIsDrawerOpen(v => !v);
  };

  const navigateTo = (page) => {
    setIsDrawerOpen(false);
    onNavigate(page);
  };

  const showLabels = isSidebarOpen || isDrawerOpen;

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

  // Popovers: full-width under the topbar on phones, anchored to the button from 640px
  const panelPosition = 'fixed inset-x-4 top-[84px] z-50 sm:absolute sm:inset-x-auto sm:right-0 sm:top-[calc(100%+10px)]';

  return (
    <div className="flex h-screen overflow-hidden bg-cream font-sans text-ink">

      {/* Drawer overlay (below 1024px) */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-30 bg-ink/60 lg:hidden" onClick={() => setIsDrawerOpen(false)} aria-hidden="true" />
      )}

      {/* Sidebar */}
      <aside
        id="app-sidebar"
        aria-label="Main navigation"
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r-2 border-ink bg-ink text-cream transition-[transform,width,visibility] duration-300 lg:visible lg:static lg:z-auto lg:translate-x-0 ${
          isDrawerOpen ? 'visible translate-x-0' : 'invisible -translate-x-full'
        } ${isSidebarOpen ? 'lg:w-72' : 'lg:w-24'}`}
      >
        <div className="flex h-full flex-col overflow-y-auto p-5">
          <div className="mb-10 flex items-center justify-between gap-2 px-1">
            {showLabels ? (
              <Logo dark subtitle="AI Kitchen Assistant" />
            ) : (
              <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border-2 border-cream bg-ink text-saffron" aria-label="Pantry Pal" role="img">
                <Leaf strokeWidth={2} className="h-5 w-5" />
              </span>
            )}
            <IconButton label="Close menu" className="lg:hidden" onClick={() => setIsDrawerOpen(false)}>
              <X strokeWidth={1.75} className="h-5 w-5" />
            </IconButton>
          </div>

          {showLabels && <p className="mono-label mb-3 px-4 text-cream/60">Menu</p>}
          <nav className="flex-1 space-y-2">
            <SidebarItem icon={LayoutDashboard} label="Dashboard" showLabel={showLabels} active={currentPage === 'dashboard'} onClick={() => navigateTo('dashboard')} />
            <SidebarItem icon={Box} label="Your Pantry" showLabel={showLabels} active={currentPage === 'ingredients'} onClick={() => navigateTo('ingredients')} />
            <SidebarItem icon={Search} label="Browse Recipes" showLabel={showLabels} active={currentPage === 'browse'} onClick={() => navigateTo('browse')} />
            <SidebarItem icon={Bookmark} label="Saved Recipes" showLabel={showLabels} active={currentPage === 'saved'} onClick={() => navigateTo('saved')} />
          </nav>

          <div className="mt-6 border-t-2 border-cream/15 pt-6">
            <button
              type="button"
              onClick={onLogout}
              aria-label={showLabels ? undefined : 'Log out'}
              className={`flex min-h-[48px] w-full items-center gap-3 rounded-full border-2 border-cream/70 font-semibold text-cream transition-colors hover:border-tomato hover:bg-tomato hover:text-white ${
                showLabels ? 'px-4' : 'justify-center'
              }`}
            >
              <LogOut strokeWidth={1.75} className="h-5 w-5" />
              {showLabels && <span>Log out</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="relative h-full min-w-0 flex-1 overflow-y-auto">
        {/* Topbar */}
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between gap-3 border-b-2 border-ink bg-paper px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <IconButton
              label="Toggle menu"
              onClick={toggleMenu}
              aria-controls="app-sidebar"
              aria-expanded={isDrawerOpen || undefined}
            >
              <Menu strokeWidth={1.75} className="h-5 w-5" />
            </IconButton>
            <div ref={searchRef} className="relative hidden w-full max-w-md flex-col md:flex">
              <label htmlFor="app-search" className="sr-only">Search recipes and ingredients</label>
              <div className="flex min-h-[44px] items-center rounded-full border-2 border-ink bg-white transition-shadow focus-within:shadow-hard focus-within:outline focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-saffron">
                <Search strokeWidth={1.75} className="ml-4 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                <input
                  id="app-search"
                  type="text"
                  value={searchQuery}
                  onChange={e => { setSearchQuery(e.target.value); setShowDropdown(true); }}
                  onFocus={() => setShowDropdown(true)}
                  className="block w-full bg-transparent px-3 py-2 text-[15px] placeholder:text-muted/70 focus:outline-none focus-visible:outline-none"
                  placeholder="Search recipes, ingredients..."
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => { setSearchQuery(''); setShowDropdown(false); }}
                    className="mr-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full hover:bg-cream"
                  >
                    <X strokeWidth={1.75} className="h-4 w-4" />
                  </button>
                )}
              </div>
              {/* Search Dropdown */}
              <AnimatePresence>
                {showDropdown && searchQuery.trim() && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full z-50 mt-2 w-full overflow-hidden rounded-[22px] border-2 border-ink bg-paper shadow-hard-lg"
                  >
                    {!hasResults ? (
                      <div className="px-4 py-6 text-center text-sm text-muted">No results found</div>
                    ) : (
                      <div className="custom-scrollbar max-h-80 overflow-y-auto py-1">
                        {searchResults.ingredients.length > 0 && (
                          <div>
                            <p className="mono-label px-4 pb-1 pt-3 text-muted">Pantry Ingredients</p>
                            {searchResults.ingredients.map((ing, i) => {
                              const v = getCategoryVisualByName(ing.category);
                              return (
                                <button
                                  key={i}
                                  type="button"
                                  onClick={() => { onNavigate('ingredients'); setShowDropdown(false); setSearchQuery(''); }}
                                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-butter"
                                >
                                  <Sticker icon={v.icon} tone={v.tone} size="sm" />
                                  <div>
                                    <p className="text-sm font-semibold">{ing.name}</p>
                                    <p className="text-xs text-muted">{ing.category} · qty: {ing.qty}</p>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        )}
                        {searchResults.recipes.length > 0 && (
                          <div>
                            <p className="mono-label px-4 pb-1 pt-3 text-muted">Saved Recipes</p>
                            {searchResults.recipes.map((recipe, i) => (
                              <button
                                key={i}
                                type="button"
                                onClick={() => { setSelectedRecipe(recipe); setShowDropdown(false); setSearchQuery(''); }}
                                className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-butter"
                              >
                                <Sticker icon={UtensilsCrossed} tone="bg-butter" size="sm" />
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-semibold">{recipe.name}</p>
                                  <p className="text-xs text-muted">{recipe.diet || 'Recipe'} · {recipe.level || ''}</p>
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

          <div ref={headerPanelRef} className="flex items-center gap-2 sm:gap-3">
            <IconButton
              label="About Pantry Pal"
              onClick={() => onNavigate('about')}
              aria-current={currentPage === 'about' ? 'page' : undefined}
              tone={currentPage === 'about' ? 'bg-saffron' : 'bg-cream hover:bg-butter'}
            >
              <Info strokeWidth={1.75} className="h-5 w-5" />
            </IconButton>
            <div className="sm:relative">
              <IconButton
                label="Settings"
                onClick={() => setHeaderPanel(prev => prev === 'settings' ? null : 'settings')}
                aria-expanded={headerPanel === 'settings'}
                tone={headerPanel === 'settings' ? 'bg-saffron' : 'bg-cream hover:bg-butter'}
              >
                <Settings strokeWidth={1.75} className="h-5 w-5" />
              </IconButton>
              <div className={panelPosition}>
                <AnimatePresence>
                  {headerPanel === 'settings' && (
                    <SettingsPanel onClose={() => setHeaderPanel(null)} />
                  )}
                </AnimatePresence>
              </div>
            </div>
            <div className="sm:relative">
              <IconButton
                label="Notifications"
                onClick={() => setHeaderPanel(prev => prev === 'notifications' ? null : 'notifications')}
                aria-expanded={headerPanel === 'notifications'}
                className="relative"
                tone={headerPanel === 'notifications' ? 'bg-saffron' : 'bg-cream hover:bg-butter'}
              >
                <Bell strokeWidth={1.75} className="h-5 w-5" />
                <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border-2 border-paper bg-tomato" aria-hidden="true" />
              </IconButton>
              <div className={panelPosition}>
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

        <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-10">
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

const StatCard = ({ icon, tone, count, label, delay, isActive, onClick }) => {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: delay * 0.05, duration: 0.3 }}
      onClick={onClick}
      aria-expanded={isActive}
      className={`flex min-h-[136px] flex-col justify-between rounded-[24px] border-2 border-ink p-4 text-left transition-[transform,box-shadow] duration-150 ${tone} ${
        isActive ? '-translate-y-1 shadow-hard-lg' : 'shadow-hard hover:-translate-y-0.5'
      }`}
    >
      <span className="flex items-start justify-between gap-2">
        <span className="font-display text-4xl font-black leading-none tracking-headline">{count}</span>
        <Sticker icon={icon} tone="bg-paper" size="sm" />
      </span>
      <span className="flex items-center justify-between gap-2 font-semibold">
        {label}
        {isActive && <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em]">Open</span>}
      </span>
    </motion.button>
  );
};

export function DashboardContent({ onNavigate, quantities: pantryQuantities }) {
    const [openCategory, setOpenCategory] = useState(null);
    const [quantities, setQuantities] = useState({});
    const [recentlyAdded, setRecentlyAdded] = useState([]);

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
            transition={{ duration: 0.4 }}
        >
        {/* Hero Section */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
                <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper py-1 pl-1 pr-4">
                    <Sticker icon={Sun} tone="bg-butter" size="xs" />
                    <span className="mono-label">Welcome back, chef</span>
                </span>
                <h1 className="headline mt-5 text-[clamp(40px,5vw,64px)]">
                    Use every ingredient <Accent>wisely.</Accent>
                </h1>
                <p className="mt-3 text-muted">Here are some of the ingredients you have available.</p>
            </div>

            <Button size="lg" onClick={() => onNavigate && onNavigate('ingredients')} className="self-start md:self-auto">
                <Plus strokeWidth={1.75} className="h-5 w-5" aria-hidden="true" />
                Add ingredient
            </Button>
        </div>

        {/* Stats Grid + Dropdown */}
        <div className="mb-2 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-6">
            {Object.keys(DASHBOARD_TO_PANTRY).map((label, i) => (
              <StatCard
                key={label}
                icon={getCategoryVisual(DASHBOARD_TO_PANTRY[label]).icon}
                tone={TILE_TONES[label]}
                count={getCategoryCount(label)}
                label={label}
                delay={i + 1}
                isActive={openCategory === label}
                onClick={() => handleCategoryClick(label)}
              />
            ))}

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
        <div className="mb-10" />

        <div className="mb-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Will Expire Section */}
            <section className="lg:col-span-7" aria-labelledby="expiring-heading">
                <h2 id="expiring-heading" className="font-display text-3xl font-black tracking-headline">
                    Expiring <Accent>soon</Accent>
                </h2>
                <p className="mt-1 text-sm text-muted">Prioritize these ingredients</p>

                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {EXPIRING_ITEMS.map(({ icon, tone, name, sub, days }) => (
                        <article key={name} className="flex flex-col rounded-[24px] border-2 border-ink bg-paper p-5 shadow-hard">
                            <div className="flex items-start justify-between gap-2">
                                <Sticker icon={icon} tone={tone} size="md" />
                                <ExpiryTag days={days} />
                            </div>
                            <h3 className="mt-4 text-lg font-bold">{name}</h3>
                            <p className="text-sm text-muted">{sub}</p>
                            <button
                                type="button"
                                onClick={() => onNavigate && onNavigate('browse')}
                                className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 self-start font-semibold underline-offset-4 hover:underline"
                            >
                                Find a recipe <ArrowRight strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                            </button>
                        </article>
                    ))}
                </div>

                <div className="mt-8 -rotate-1 rounded-[28px] border-2 border-ink bg-ink p-6 text-cream shadow-hard-lg-saffron">
                    <div className="flex items-center gap-2.5">
                        <Sticker icon={Sparkles} tone="bg-saffron" size="xs" />
                        <span className="mono-label text-saffron">Gemini AI suggests</span>
                    </div>
                    <p className="mt-3 font-display text-2xl font-black leading-tight tracking-headline">
                        Your beef steak goes first. <Accent className="text-saffron">Cook it tonight.</Accent>
                    </p>
                    <p className="mt-2 text-sm text-cream/80">Pair it with the avocado and let Gemini write the recipe.</p>
                    <Button className="mt-5" onClick={() => onNavigate && onNavigate('browse')}>
                        Generate a recipe
                        <ArrowRight strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                    </Button>
                </div>
            </section>

            {/* Newly Purchased Section */}
            <section className="lg:col-span-5" aria-labelledby="recent-heading">
                <h2 id="recent-heading" className="font-display text-3xl font-black tracking-headline">
                    Recently <Accent>added</Accent>
                </h2>
                <p className="mt-1 text-sm text-muted">New arrivals in your pantry</p>

                <div className="mt-5">
                     {recentlyAdded.length > 0 ? (
                        <ul className="space-y-3">
                        {recentlyAdded.map((item, i) => {
                          const v = getCategoryVisual(item.key ? item.key.split(':')[0] : '');
                          return (
                            <li key={i} className="flex items-center gap-4 rounded-[20px] border-2 border-ink bg-paper p-3.5">
                                <Sticker icon={v.icon} tone={v.tone} size="md" />
                                <div className="min-w-0 flex-1">
                                    <h3 className="truncate font-bold">{item.name}</h3>
                                    <p className="text-xs text-muted">{item.category} • {item.qty} {item.qty === 1 ? 'item' : 'items'}</p>
                                </div>
                                <ChevronRight strokeWidth={1.75} className="h-5 w-5 text-muted" aria-hidden="true" />
                            </li>
                          );
                        })}
                        </ul>
                     ) : (
                        <div className="rounded-[24px] border-2 border-dashed border-ink bg-paper p-8 text-center">
                            <Sticker icon={Salad} tone="bg-mint" size="lg" className="mx-auto -rotate-6" />
                            <p className="mb-4 mt-4 font-medium text-muted">Add ingredients to your pantry</p>
                            <Button size="sm" onClick={() => onNavigate && onNavigate('ingredients')}>
                                <Plus strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                                Add Ingredients
                            </Button>
                        </div>
                     )}
                </div>
            </section>
        </div>
        </motion.div>
    )
}
