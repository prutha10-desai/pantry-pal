import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, X, Check, Trash2, ChevronDown } from 'lucide-react';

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
const QuantityControl = ({ value, onChange }) => (
  <div className="flex items-center gap-1.5">
    <button
      onClick={(e) => { e.stopPropagation(); onChange(Math.max(0, value - 1)); }}
      className="w-7 h-7 rounded-full bg-gray-100 hover:bg-red-100 hover:text-red-500 flex items-center justify-center transition-all text-gray-500 border border-gray-200 hover:border-red-300 hover:scale-110 active:scale-95"
    >
      <Minus className="w-3 h-3" />
    </button>
    <span className="w-6 text-center text-sm font-bold text-gray-700 select-none">{value}</span>
    <button
      onClick={(e) => { e.stopPropagation(); onChange(Math.min(9, value + 1)); }}
      className="w-7 h-7 rounded-full bg-gray-100 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-all text-gray-500 border border-gray-200 hover:border-primary/40 hover:scale-110 active:scale-95"
    >
      <Plus className="w-3 h-3" />
    </button>
  </div>
);

// ─── Single Ingredient Row ───────────────────────────────────────────────────
const IngredientRow = ({ item, categoryId, quantities, onAdd, onRemove, onQuantityChange }) => {
  const key = `${categoryId}:${item.name}`;
  const qty = quantities[key] ?? 0;
  const isAdded = qty > 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex items-center gap-3 px-4 py-3 rounded-2xl border transition-all ${
        isAdded
          ? 'bg-primary/5 border-primary/25 shadow-sm'
          : 'bg-white/60 border-gray-100 hover:bg-white/90'
      }`}
    >
      <span className="text-xl flex-shrink-0">{item.emoji}</span>
      <span className="text-sm font-semibold text-gray-700 flex-1 truncate">{item.name}</span>

      <QuantityControl
        value={qty}
        onChange={(v) => onQuantityChange(key, v)}
      />

      {/* Add button */}
      <button
        onClick={(e) => { e.stopPropagation(); onAdd(key, item.name); }}
        className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all border ${
          isAdded
            ? 'bg-primary/10 border-primary/30 text-primary'
            : 'bg-gray-50 border-gray-200 text-gray-400 hover:bg-primary/10 hover:border-primary/30 hover:text-primary'
        } hover:scale-110 active:scale-95`}
        title="Add"
      >
        <Check className="w-4 h-4" />
      </button>

      {/* Remove button */}
      <button
        onClick={(e) => { e.stopPropagation(); onRemove(key); }}
        className="w-8 h-8 rounded-xl flex items-center justify-center transition-all border bg-gray-50 border-gray-200 text-gray-400 hover:bg-red-50 hover:border-red-300 hover:text-red-500 hover:scale-110 active:scale-95"
        title="Remove"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

// ─── Dropdown Menu for a Category ────────────────────────────────────────────
const CategoryDropdown = ({ category, quantities, onQuantityChange, onAdd, onRemove, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0, y: -20 }}
      animate={{ opacity: 1, height: 'auto', y: 0 }}
      exit={{ opacity: 0, height: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      className="overflow-hidden"
    >
      <div className="pt-4 pb-2">
        <div className="bg-white/80 backdrop-blur-xl border border-white/60 rounded-3xl shadow-lift p-5">
          {/* Dropdown Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{category.icon}</span>
              <div>
                <h4 className="text-lg font-bold font-heading text-gray-800">{category.name}</h4>
                <p className="text-xs text-gray-400">{category.items.length} items available</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Ingredients List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-[400px] overflow-y-auto custom-scrollbar pr-1">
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
        </div>
      </div>
    </motion.div>
  );
};

// ─── Single Category Popup Card ──────────────────────────────────────────────
const CategoryCard = ({ category, isSelected, isOtherSelected, quantities, onSelect, index }) => {
  // Calculate totals for this category
  const selectedItems = category.items.filter(item => {
    const key = `${category.id}:${item.name}`;
    return (quantities[key] ?? 0) > 0;
  });
  const totalSelected = selectedItems.length;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, rotateX: 15 }}
      animate={{
        opacity: isOtherSelected ? 0.6 : 1,
        y: 0,
        rotateX: 0,
        scale: isSelected ? 1.05 : isOtherSelected ? 0.92 : 1,
        z: isSelected ? 50 : 0,
      }}
      whileHover={!isSelected ? {
        scale: isOtherSelected ? 0.95 : 1.06,
        y: -8,
        rotateX: -5,
        rotateY: 5,
        z: 30,
      } : {}}
      whileTap={{ scale: 0.97 }}
      transition={{
        duration: 0.5,
        ease: [0.23, 1, 0.32, 1],
        delay: index * 0.03,
        layout: { duration: 0.4 },
      }}
      onClick={() => onSelect(category.id)}
      className={`relative cursor-pointer select-none perspective-1000 preserve-3d`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Card Body */}
      <div
        className={`relative p-5 rounded-3xl border-2 transition-all duration-300 overflow-hidden ${
          isSelected
            ? `bg-gradient-to-br ${category.color} border-white/50 shadow-2xl ring-4 ${category.ring}/30`
            : 'bg-white/70 backdrop-blur-md border-white/40 shadow-soft hover:shadow-lift hover:border-white/60'
        }`}
        style={{
          transformStyle: 'preserve-3d',
          transform: isSelected ? 'translateZ(20px)' : 'translateZ(0px)',
        }}
      >
        {/* Decorative floating sphere */}
        <div
          className={`absolute -top-4 -right-4 w-20 h-20 rounded-full opacity-20 blur-xl transition-all duration-500 ${
            isSelected ? 'bg-white scale-150' : `bg-gradient-to-br ${category.color} scale-100`
          }`}
        />

        {/* Glow effect on selected */}
        {isSelected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 rounded-3xl bg-white/10 backdrop-blur-[1px]"
          />
        )}

        {/* Icon */}
        <motion.div
          animate={isSelected ? { rotate: [0, -10, 10, 0], scale: 1.2 } : { rotate: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative z-10 text-4xl mb-3 drop-shadow-sm"
        >
          {category.icon}
        </motion.div>

        {/* Category Name */}
        <h3
          className={`relative z-10 font-heading font-bold text-sm mb-1 transition-colors duration-300 ${
            isSelected ? 'text-white' : 'text-gray-800'
          }`}
        >
          {category.name}
        </h3>

        {/* Selected Count */}
        <div className={`relative z-10 text-xs font-semibold transition-colors duration-300 ${
          isSelected ? 'text-white/80' : 'text-gray-400'
        }`}>
          {totalSelected > 0 ? `${totalSelected} selected` : 'None selected'}
        </div>

        {/* Selected ingredient names (truncated) */}
        {totalSelected > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className={`relative z-10 mt-2 text-[10px] leading-tight font-medium truncate ${
              isSelected ? 'text-white/70' : 'text-primary/70'
            }`}
          >
            {selectedItems.slice(0, 3).map(i => i.name).join(', ')}
            {totalSelected > 3 && ` +${totalSelected - 3}`}
          </motion.div>
        )}

        {/* Expand indicator */}
        <motion.div
          animate={{ rotate: isSelected ? 180 : 0 }}
          className={`absolute bottom-3 right-3 z-10 transition-colors ${
            isSelected ? 'text-white/60' : 'text-gray-300'
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>

        {/* Badge for count */}
        {totalSelected > 0 && !isSelected && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-2 -right-2 z-20 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold shadow-lg shadow-primary/30"
          >
            {totalSelected}
          </motion.div>
        )}
      </div>
    </motion.div>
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
      initial={{ opacity: 0, y: 30 }}
      animate={{
        opacity: isOtherSelected ? 0.6 : 1,
        y: 0,
        scale: isOtherSelected ? 0.92 : 1,
      }}
      whileHover={{ scale: isOtherSelected ? 0.95 : 1.06, y: -8 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
    >
      {!isAdding ? (
        <div
          onClick={() => setIsAdding(true)}
          className="relative p-5 rounded-3xl border-2 border-dashed border-gray-300 bg-white/40 backdrop-blur-md cursor-pointer hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 group h-full flex flex-col items-center justify-center min-h-[160px]"
        >
          <motion.div
            whileHover={{ rotate: 90 }}
            transition={{ duration: 0.3 }}
            className="w-12 h-12 rounded-2xl bg-gray-100 group-hover:bg-primary/10 flex items-center justify-center mb-3 transition-colors"
          >
            <Plus className="w-6 h-6 text-gray-400 group-hover:text-primary transition-colors" />
          </motion.div>
          <h3 className="font-heading font-bold text-sm text-gray-400 group-hover:text-primary transition-colors">
            Add Category
          </h3>
          <p className="text-[10px] text-gray-300 mt-1">Custom category</p>
        </div>
      ) : (
        <motion.div
          initial={{ rotateY: 90 }}
          animate={{ rotateY: 0 }}
          className="relative p-5 rounded-3xl border-2 border-primary/30 bg-white/80 backdrop-blur-md min-h-[160px] flex flex-col justify-center"
        >
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="Category name..."
            maxLength={30}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 bg-white/80 mb-3"
            autoFocus
          />
          <div className="flex gap-2">
            <button
              onClick={handleSubmit}
              className="flex-1 py-2 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary-dark transition-colors"
            >
              Create
            </button>
            <button
              onClick={() => { setIsAdding(false); setNewName(''); }}
              className="flex-1 py-2 bg-gray-100 text-gray-500 rounded-xl text-xs font-bold hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
          </div>
        </motion.div>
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
      transition={{ duration: 0.6 }}
      className="pb-10"
    >
      {/* Page Header */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <motion.h2
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="text-4xl font-heading font-bold text-gray-800 mb-2"
          >
            Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-500">
              Ingredients
            </span>
          </motion.h2>
          <motion.p
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 font-medium"
          >
            Select a category to manage your pantry
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-3"
        >
          <div className="bg-white/70 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/50 shadow-soft">
            <span className="text-2xl font-bold text-primary">{totalIngredients}</span>
            <span className="text-sm text-gray-500 ml-2 font-medium">items added</span>
          </div>
        </motion.div>
      </div>

      {/* Category Cards Grid */}
      <motion.div
        layout
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-4"
        style={{ perspective: '1200px' }}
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
