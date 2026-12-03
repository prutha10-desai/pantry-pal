import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, X, Check, Trash2, ChevronDown } from 'lucide-react';
import { Button, IconButton, Input, Sticker, Accent, getCategoryVisual } from './ui';

// ─── Category Data with Ingredients ─────────────────────────────────────────
export const CATEGORIES = [
  {
    id: 'spices-herbs',
    name: 'Spices & Herbs',
    icon: '🧄',
    color: 'from-amber-400 to-orange-500',
    bg: 'bg-amber-50',
    ring: 'ring-amber-300',
    items: [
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
      { emoji: '🌿', name: 'Rosemary' },
      { emoji: '🍃', name: 'Bay Leaf' },
      { emoji: '🌿', name: 'Thyme' },
      { emoji: '🫙', name: 'Paprika' },
      { emoji: '🌿', name: 'Parsley' },
      { emoji: '🌿', name: 'Cilantro' },
      { emoji: '🟤', name: 'Nutmeg' },
      { emoji: '🌿', name: 'Mint' },
    ],
  },
  {
    id: 'fruits',
    name: 'Fruits',
    icon: '🍉',
    color: 'from-pink-400 to-rose-500',
    bg: 'bg-pink-50',
    ring: 'ring-pink-300',
    items: [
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
      { emoji: '🥥', name: 'Coconut' },
    ],
  },
  {
    id: 'vegetables',
    name: 'Vegetables',
    icon: '🥬',
    color: 'from-green-400 to-emerald-500',
    bg: 'bg-green-50',
    ring: 'ring-green-300',
    items: [
      { emoji: '🥬', name: 'Spinach' },
      { emoji: '🥕', name: 'Carrot' },
      { emoji: '🧅', name: 'Onion' },
      { emoji: '🥦', name: 'Broccoli' },
      { emoji: '🍅', name: 'Tomato' },
      { emoji: '🥒', name: 'Cucumber' },
      { emoji: '🌽', name: 'Corn' },
      { emoji: '🍆', name: 'Eggplant' },
      { emoji: '🫑', name: 'Bell Pepper' },
      { emoji: '🥔', name: 'Potato' },
      { emoji: '🧄', name: 'Garlic Cloves' },
      { emoji: '🥗', name: 'Lettuce' },
      { emoji: '🍄', name: 'Mushroom' },
      { emoji: '🌶️', name: 'Green Chili' },
      { emoji: '🫘', name: 'Green Beans' },
    ],
  },
  {
    id: 'dairy',
    name: 'Dairy Products',
    icon: '🥛',
    color: 'from-blue-300 to-sky-400',
    bg: 'bg-blue-50',
    ring: 'ring-blue-300',
    items: [
      { emoji: '🥛', name: 'Milk' },
      { emoji: '🧀', name: 'Cheese' },
      { emoji: '🧈', name: 'Butter' },
      { emoji: '🍦', name: 'Yogurt' },
      { emoji: '🥛', name: 'Heavy Cream' },
      { emoji: '🧀', name: 'Mozzarella' },
      { emoji: '🧀', name: 'Parmesan' },
      { emoji: '🧈', name: 'Ghee' },
      { emoji: '🥛', name: 'Buttermilk' },
      { emoji: '🍦', name: 'Sour Cream' },
      { emoji: '🧀', name: 'Cream Cheese' },
      { emoji: '🧀', name: 'Cottage Cheese' },
    ],
  },
  {
    id: 'sauces',
    name: 'Sauces',
    icon: '🥫',
    color: 'from-red-400 to-rose-500',
    bg: 'bg-red-50',
    ring: 'ring-red-300',
    items: [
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
      { emoji: '🥜', name: 'Tahini' },
    ],
  },
  {
    id: 'meats',
    name: 'Meats',
    icon: '🥩',
    color: 'from-rose-400 to-red-500',
    bg: 'bg-rose-50',
    ring: 'ring-rose-300',
    items: [
      { emoji: '🥩', name: 'Beef Steak' },
      { emoji: '🍗', name: 'Chicken' },
      { emoji: '🌭', name: 'Beef Sausage' },
      { emoji: '🥓', name: 'Bacon' },
      { emoji: '🍖', name: 'Pork Chop' },
      { emoji: '🍗', name: 'Turkey' },
      { emoji: '🥩', name: 'Lamb' },
      { emoji: '🍖', name: 'Ham' },
      { emoji: '🌭', name: 'Chorizo' },
      { emoji: '🥩', name: 'Ground Beef' },
    ],
  },
  {
    id: 'oils-vinegar',
    name: 'Oils & Vinegar',
    icon: '🫒',
    color: 'from-yellow-400 to-amber-500',
    bg: 'bg-yellow-50',
    ring: 'ring-yellow-300',
    items: [
      { emoji: '🫒', name: 'Olive Oil' },
      { emoji: '🌻', name: 'Sunflower Oil' },
      { emoji: '🥥', name: 'Coconut Oil' },
      { emoji: '🧈', name: 'Sesame Oil' },
      { emoji: '🫙', name: 'Apple Cider Vinegar' },
      { emoji: '🫙', name: 'Balsamic Vinegar' },
      { emoji: '🫙', name: 'White Vinegar' },
      { emoji: '🫙', name: 'Rice Vinegar' },
      { emoji: '🌿', name: 'Avocado Oil' },
      { emoji: '🥜', name: 'Peanut Oil' },
    ],
  },
  {
    id: 'rice',
    name: 'Rice',
    icon: '🍚',
    color: 'from-stone-300 to-stone-400',
    bg: 'bg-stone-50',
    ring: 'ring-stone-300',
    items: [
      { emoji: '🍚', name: 'White Rice' },
      { emoji: '🍚', name: 'Brown Rice' },
      { emoji: '🍚', name: 'Basmati Rice' },
      { emoji: '🍚', name: 'Jasmine Rice' },
      { emoji: '🍚', name: 'Arborio Rice' },
      { emoji: '🍚', name: 'Wild Rice' },
      { emoji: '🍚', name: 'Sticky Rice' },
      { emoji: '🍚', name: 'Sushi Rice' },
    ],
  },
  {
    id: 'pasta-noodles',
    name: 'Pasta & Noodles',
    icon: '🍝',
    color: 'from-yellow-300 to-orange-400',
    bg: 'bg-orange-50',
    ring: 'ring-orange-300',
    items: [
      { emoji: '🍝', name: 'Spaghetti' },
      { emoji: '🍝', name: 'Penne' },
      { emoji: '🍝', name: 'Fettuccine' },
      { emoji: '🍝', name: 'Macaroni' },
      { emoji: '🍝', name: 'Lasagna Sheets' },
      { emoji: '🍜', name: 'Ramen Noodles' },
      { emoji: '🍜', name: 'Udon' },
      { emoji: '🍜', name: 'Rice Noodles' },
      { emoji: '🍜', name: 'Egg Noodles' },
      { emoji: '🍝', name: 'Fusilli' },
    ],
  },
  {
    id: 'flours-baking',
    name: 'Flours & Baking Mix',
    icon: '🫙',
    color: 'from-amber-200 to-yellow-400',
    bg: 'bg-amber-50',
    ring: 'ring-amber-200',
    items: [
      { emoji: '🫙', name: 'All-Purpose Flour' },
      { emoji: '🫙', name: 'Whole Wheat Flour' },
      { emoji: '🫙', name: 'Almond Flour' },
      { emoji: '🫙', name: 'Coconut Flour' },
      { emoji: '🫙', name: 'Cornstarch' },
      { emoji: '🫙', name: 'Bread Flour' },
      { emoji: '🫙', name: 'Cake Flour' },
      { emoji: '🫙', name: 'Pancake Mix' },
      { emoji: '🫙', name: 'Biscuit Mix' },
    ],
  },
  {
    id: 'other-grains',
    name: 'Other Grains',
    icon: '🌾',
    color: 'from-lime-300 to-green-400',
    bg: 'bg-lime-50',
    ring: 'ring-lime-300',
    items: [
      { emoji: '🌾', name: 'Oats' },
      { emoji: '🌾', name: 'Quinoa' },
      { emoji: '🌾', name: 'Barley' },
      { emoji: '🌾', name: 'Couscous' },
      { emoji: '🌾', name: 'Bulgur' },
      { emoji: '🌾', name: 'Millet' },
      { emoji: '🌾', name: 'Polenta' },
      { emoji: '🌾', name: 'Cornmeal' },
    ],
  },
  {
    id: 'lentils-beans',
    name: 'Dried Lentils & Beans',
    icon: '🫘',
    color: 'from-orange-300 to-amber-500',
    bg: 'bg-orange-50',
    ring: 'ring-orange-300',
    items: [
      { emoji: '🫘', name: 'Red Lentils' },
      { emoji: '🫘', name: 'Green Lentils' },
      { emoji: '🫘', name: 'Black Beans' },
      { emoji: '🫘', name: 'Kidney Beans' },
      { emoji: '🫘', name: 'Chickpeas' },
      { emoji: '🫘', name: 'Navy Beans' },
      { emoji: '🫘', name: 'Pinto Beans' },
      { emoji: '🫘', name: 'Split Peas' },
      { emoji: '🫘', name: 'Mung Beans' },
      { emoji: '🫘', name: 'Soybeans' },
    ],
  },
  {
    id: 'nuts-seeds',
    name: 'Nuts & Seeds',
    icon: '🥜',
    color: 'from-amber-400 to-yellow-600',
    bg: 'bg-amber-50',
    ring: 'ring-amber-300',
    items: [
      { emoji: '🥜', name: 'Peanuts' },
      { emoji: '🌰', name: 'Almonds' },
      { emoji: '🌰', name: 'Walnuts' },
      { emoji: '🌰', name: 'Cashews' },
      { emoji: '🌰', name: 'Pistachios' },
      { emoji: '🌻', name: 'Sunflower Seeds' },
      { emoji: '🫙', name: 'Chia Seeds' },
      { emoji: '🫙', name: 'Flax Seeds' },
      { emoji: '🥥', name: 'Coconut Flakes' },
      { emoji: '🌰', name: 'Pecans' },
      { emoji: '🫙', name: 'Sesame Seeds' },
      { emoji: '🌰', name: 'Hazelnuts' },
    ],
  },
  {
    id: 'baking-essentials',
    name: 'Baking Essentials',
    icon: '🧁',
    color: 'from-pink-300 to-purple-400',
    bg: 'bg-pink-50',
    ring: 'ring-pink-300',
    items: [
      { emoji: '🧁', name: 'Baking Soda' },
      { emoji: '🧁', name: 'Baking Powder' },
      { emoji: '🍯', name: 'Honey' },
      { emoji: '🫙', name: 'Vanilla Extract' },
      { emoji: '🟤', name: 'Brown Sugar' },
      { emoji: '⬜', name: 'White Sugar' },
      { emoji: '🫙', name: 'Maple Syrup' },
      { emoji: '🍫', name: 'Cocoa Powder' },
      { emoji: '🍫', name: 'Chocolate Chips' },
      { emoji: '🥚', name: 'Eggs' },
      { emoji: '🟡', name: 'Yeast' },
      { emoji: '🍬', name: 'Powdered Sugar' },
    ],
  },
  {
    id: 'cereals-snacks',
    name: 'Cereals & Snacks',
    icon: '🥣',
    color: 'from-violet-300 to-indigo-400',
    bg: 'bg-violet-50',
    ring: 'ring-violet-300',
    items: [
      { emoji: '🥣', name: 'Cornflakes' },
      { emoji: '🥣', name: 'Granola' },
      { emoji: '🍿', name: 'Popcorn' },
      { emoji: '🥣', name: 'Muesli' },
      { emoji: '🍪', name: 'Crackers' },
      { emoji: '🥜', name: 'Trail Mix' },
      { emoji: '🫙', name: 'Protein Bars' },
      { emoji: '🍘', name: 'Rice Cakes' },
      { emoji: '🥣', name: 'Oatmeal' },
      { emoji: '🍫', name: 'Granola Bars' },
    ],
  },
  {
    id: 'seafood',
    name: 'Sea Food',
    icon: '🦐',
    color: 'from-cyan-400 to-teal-500',
    bg: 'bg-cyan-50',
    ring: 'ring-cyan-300',
    items: [
      { emoji: '🐟', name: 'Salmon' },
      { emoji: '🐟', name: 'Tuna' },
      { emoji: '🦐', name: 'Shrimp' },
      { emoji: '🦀', name: 'Crab' },
      { emoji: '🦞', name: 'Lobster' },
      { emoji: '🐟', name: 'Cod' },
      { emoji: '🐟', name: 'Tilapia' },
      { emoji: '🦑', name: 'Squid' },
      { emoji: '🐚', name: 'Clams' },
      { emoji: '🦪', name: 'Oysters' },
      { emoji: '🐟', name: 'Sardines' },
      { emoji: '🐟', name: 'Mackerel' },
    ],
  },
  {
    id: 'add-ons',
    name: 'Add Ons',
    icon: '🧀',
    color: 'from-emerald-300 to-green-500',
    bg: 'bg-emerald-50',
    ring: 'ring-emerald-300',
    items: [
      { emoji: '🧀', name: 'Cheese Slices' },
      { emoji: '🍯', name: 'Honey' },
      { emoji: '🥜', name: 'Peanut Butter' },
      { emoji: '🍓', name: 'Strawberry Jam' },
      { emoji: '🥒', name: 'Pickles' },
      { emoji: '🍋', name: 'Lemon Zest' },
      { emoji: '🫒', name: 'Olives' },
      { emoji: '🍅', name: 'Sun-dried Tomatoes' },
      { emoji: '🧁', name: 'Whipped Cream' },
      { emoji: '🥛', name: 'Condensed Milk' },
      { emoji: '🫙', name: 'Capers' },
      { emoji: '🌶️', name: 'Jalapenos' },
    ],
  },
];

// ─── Quantity Control (minus on left, number center, plus on right) ──────────
const QuantityControl = ({ value, onChange, itemName }) => (
  <div className="flex items-center gap-1">
    <button
      type="button"
      aria-label={`Decrease ${itemName}`}
      onClick={(e) => { e.stopPropagation(); onChange(Math.max(0, value - 1)); }}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-white transition-colors hover:bg-blush"
    >
      <Minus strokeWidth={1.75} className="h-4 w-4" />
    </button>
    <span className="w-6 select-none text-center font-mono text-sm font-medium">{value}</span>
    <button
      type="button"
      aria-label={`Increase ${itemName}`}
      onClick={(e) => { e.stopPropagation(); onChange(Math.min(9, value + 1)); }}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-white transition-colors hover:bg-mint"
    >
      <Plus strokeWidth={1.75} className="h-4 w-4" />
    </button>
  </div>
);

// ─── Single Ingredient Row (checkbox chip) ───────────────────────────────────
const IngredientRow = ({ item, categoryId, quantities, onAdd, onRemove, onQuantityChange }) => {
  const key = `${categoryId}:${item.name}`;
  const qty = quantities[key] ?? 0;
  const isAdded = qty > 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`flex flex-wrap items-center gap-2 rounded-[22px] border-2 border-ink p-1.5 transition-colors ${
        isAdded ? 'bg-pistachio' : 'bg-white'
      }`}
    >
      {/* Add button (checkbox look) */}
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onAdd(key, item.name); }}
        aria-label={`Add ${item.name}`}
        aria-pressed={isAdded}
        title="Add"
        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border-2 border-ink transition-colors ${
          isAdded ? 'bg-ink text-pistachio' : 'bg-white text-ink hover:bg-mint'
        }`}
      >
        <Check strokeWidth={isAdded ? 2.5 : 1.75} className="h-5 w-5" />
      </button>

      <span className="min-w-[5rem] flex-1 truncate text-sm font-semibold">{item.name}</span>

      <div className="flex items-center gap-1">
        <QuantityControl
          value={qty}
          itemName={item.name}
          onChange={(v) => onQuantityChange(key, v)}
        />

        {/* Remove button */}
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onRemove(key); }}
          aria-label={`Remove ${item.name}`}
          title="Remove"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-white transition-colors hover:bg-blush"
        >
          <Trash2 strokeWidth={1.75} className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
};

// ─── Dropdown Menu for a Category ────────────────────────────────────────────
const CategoryDropdown = ({ category, quantities, onQuantityChange, onAdd, onRemove, onClose }) => {
  const visual = getCategoryVisual(category.id);
  const categoryKeys = category.items
    .map((item) => `${category.id}:${item.name}`)
    .filter((key) => key in quantities);

  // Clear: same as pressing Remove on every item in this category
  const handleClear = () => categoryKeys.forEach((key) => onRemove(key));

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      <div className="pb-2 pt-4">
        <section
          aria-label={`${category.name} ingredients`}
          className="rounded-[28px] border-2 border-ink bg-paper p-5 shadow-hard-lg sm:p-6"
        >
          {/* Dropdown Header */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Sticker icon={visual.icon} tone={visual.tone} size="md" />
              <div>
                <h3 className="font-display text-2xl font-black tracking-headline">{category.name}</h3>
                <p className="mono-label mt-0.5 text-muted">{category.items.length} items available</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={handleClear} disabled={categoryKeys.length === 0}>
                Clear
              </Button>
              <Button size="sm" onClick={onClose} title="Changes are saved as you go">
                <Check strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                Save
              </Button>
              <IconButton label={`Close ${category.name}`} onClick={onClose} tone="bg-paper hover:bg-cream">
                <X strokeWidth={1.75} className="h-4 w-4" />
              </IconButton>
            </div>
          </div>

          {/* Ingredients List */}
          {category.items.length === 0 ? (
            <p className="rounded-2xl border-2 border-dashed border-ink px-4 py-6 text-center text-sm text-muted">
              No ingredients in this category yet.
            </p>
          ) : (
            <div className="custom-scrollbar grid max-h-[440px] grid-cols-1 gap-2.5 overflow-y-auto p-1 sm:grid-cols-2 xl:grid-cols-3">
              {category.items.map((item) => (
                <IngredientRow
                  key={item.name}
                  item={item}
                  categoryId={category.id}
                  quantities={quantities}
                  onAdd={onAdd}
                  onRemove={onRemove}
                  onQuantityChange={onQuantityChange}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </motion.div>
  );
};

// ─── Single Category Tile ────────────────────────────────────────────────────
const CategoryCard = ({ category, isSelected, isOtherSelected, quantities, onSelect, index }) => {
  // Calculate totals for this category
  const selectedItems = category.items.filter(item => {
    const key = `${category.id}:${item.name}`;
    return (quantities[key] ?? 0) > 0;
  });
  const totalSelected = selectedItems.length;
  const visual = getCategoryVisual(category.id);

  return (
    <motion.button
      layout
      type="button"
      initial={{ opacity: 0 }}
      animate={{ opacity: isOtherSelected ? 0.7 : 1 }}
      transition={{ duration: 0.3, delay: index * 0.02, layout: { duration: 0.3 } }}
      onClick={() => onSelect(category.id)}
      aria-expanded={isSelected}
      className={`relative flex min-h-[156px] w-full select-none flex-col rounded-[24px] border-2 border-ink p-4 text-left transition-[box-shadow,background-color] duration-150 ${
        isSelected ? 'bg-mint shadow-hard-lg' : 'bg-paper shadow-hard hover:bg-white'
      }`}
    >
      <span className="flex items-start justify-between">
        <Sticker icon={visual.icon} tone={visual.tone} size="md" />
        <ChevronDown
          strokeWidth={1.75}
          className={`h-5 w-5 transition-transform ${isSelected ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </span>

      {/* Category Name */}
      <span className="mt-4 font-display text-lg font-black leading-tight tracking-headline">
        {category.name}
      </span>

      {/* Selected Count */}
      <span
        className={`mt-2 inline-flex self-start rounded-full border-2 border-ink px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] ${
          totalSelected > 0 ? 'bg-saffron' : 'bg-white'
        }`}
      >
        {totalSelected > 0 ? `${totalSelected} selected` : 'None selected'}
      </span>

      {/* Selected ingredient names (truncated) */}
      {totalSelected > 0 && (
        <span className="mt-2 block truncate text-xs text-muted">
          {selectedItems.slice(0, 3).map(i => i.name).join(', ')}
          {totalSelected > 3 && ` +${totalSelected - 3}`}
        </span>
      )}
    </motion.button>
  );
};

// ─── Add Custom Category Card ────────────────────────────────────────────────
const AddCategoryCard = ({ onAdd, isOtherSelected }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');

  const handleSubmit = () => {
    if (newName.trim()) {
      onAdd(newName.trim());
      setNewName('');
      setIsAdding(false);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: isOtherSelected ? 0.7 : 1 }}
      transition={{ duration: 0.3 }}
    >
      {!isAdding ? (
        <button
          type="button"
          onClick={() => setIsAdding(true)}
          className="flex h-full min-h-[156px] w-full flex-col items-center justify-center rounded-[24px] border-2 border-dashed border-ink bg-transparent p-4 transition-colors hover:bg-paper"
        >
          <Sticker icon={Plus} tone="bg-cream" size="md" />
          <span className="mt-3 font-display text-lg font-black tracking-headline">Add Category</span>
          <span className="mono-label mt-1 text-[10px] text-muted">Custom category</span>
        </button>
      ) : (
        <div className="flex min-h-[156px] flex-col justify-center gap-3 rounded-[24px] border-2 border-ink bg-paper p-4 shadow-hard">
          <Input
            label="Category name"
            hideLabel
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="Category name..."
            maxLength={30}
            inputClassName="min-h-[44px] text-sm"
            autoFocus
          />
          <div className="flex gap-2">
            <Button size="sm" onClick={handleSubmit} className="flex-1 px-2">
              Create
            </Button>
            <Button variant="secondary" size="sm" onClick={() => { setIsAdding(false); setNewName(''); }} className="flex-1 px-2">
              Cancel
            </Button>
          </div>
        </div>
      )}
    </motion.div>
  );
};

// ─── Main Ingredients Page ───────────────────────────────────────────────────
export default function IngredientsPage({ quantities, setQuantities }) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [customCategories, setCustomCategories] = useState([]);

  const allCategories = [
    ...CATEGORIES,
    ...customCategories,
  ];

  const handleCategorySelect = (id) => {
    setSelectedCategory(prev => (prev === id ? null : id));
  };

  const handleQuantityChange = (key, value) => {
    setQuantities(prev => ({ ...prev, [key]: value }));
  };

  const handleAdd = (key, name) => {
    setQuantities(prev => {
      const newQty = Math.max(1, prev[key] ?? 0);
      const next = { ...prev, [key]: newQty };

      // Persist to localStorage for "Recently Added" on dashboard
      const [categoryId] = key.split(':');
      const category = allCategories.find(c => c.id === categoryId);
      const item = category?.items.find(i => i.name === name);

      const stored = JSON.parse(localStorage.getItem('recentlyAddedIngredients') || '[]');
      // Remove existing entry for this key if present
      const filtered = stored.filter(e => e.key !== key);
      filtered.unshift({
        key,
        name,
        emoji: item?.emoji || '📦',
        category: category?.name || categoryId,
        bg: category?.bg || 'bg-gray-50',
        qty: newQty,
        addedAt: Date.now(),
      });
      // Keep only last 10
      localStorage.setItem('recentlyAddedIngredients', JSON.stringify(filtered.slice(0, 10)));

      return next;
    });
  };

  const handleRemove = (key) => {
    setQuantities(prev => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
    // Also remove from recently added in localStorage
    const stored = JSON.parse(localStorage.getItem('recentlyAddedIngredients') || '[]');
    const filtered = stored.filter(e => e.key !== key);
    localStorage.setItem('recentlyAddedIngredients', JSON.stringify(filtered));
  };

  const handleAddCustomCategory = (name) => {
    const id = `custom-${name.toLowerCase().replace(/\s+/g, '-')}`;
    setCustomCategories(prev => [
      ...prev,
      {
        id,
        name,
        icon: '📦',
        color: 'from-gray-400 to-gray-500',
        bg: 'bg-gray-50',
        ring: 'ring-gray-300',
        items: [],
      },
    ]);
  };

  // Total selected across all categories
  const totalIngredients = Object.values(quantities).filter(v => v > 0).length;

  const selectedCat = allCategories.find(c => c.id === selectedCategory);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="pb-10"
    >
      {/* Page Header */}
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="headline text-[clamp(40px,5vw,64px)]">
            Your <Accent>ingredients.</Accent>
          </h1>
          <p className="mt-3 text-muted">Select a category to manage your pantry</p>
        </div>

        <div className="inline-flex items-baseline gap-2 self-start rounded-full border-2 border-ink bg-saffron px-5 py-2 shadow-hard sm:self-auto" role="status">
          <span className="font-display text-3xl font-black tracking-headline">{totalIngredients}</span>
          <span className="mono-label">items added</span>
        </div>
      </div>

      {/* Category Cards Grid */}
      <motion.div
        layout
        className="mb-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
      >
        {allCategories.map((cat, index) => (
          <CategoryCard
            key={cat.id}
            category={cat}
            index={index}
            isSelected={selectedCategory === cat.id}
            isOtherSelected={selectedCategory !== null && selectedCategory !== cat.id}
            quantities={quantities}
            onSelect={handleCategorySelect}
          />
        ))}

        {/* Add Category Card */}
        <AddCategoryCard
          onAdd={handleAddCustomCategory}
          isOtherSelected={selectedCategory !== null}
        />
      </motion.div>

      {/* Dropdown Panel for Selected Category */}
      <AnimatePresence mode="wait">
        {selectedCat && (
          <CategoryDropdown
            key={selectedCat.id}
            category={selectedCat}
            quantities={quantities}
            onQuantityChange={handleQuantityChange}
            onAdd={handleAdd}
            onRemove={handleRemove}
            onClose={() => setSelectedCategory(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
