export type PantryItem = {
  emoji: string
  name: string
}

export type PantryCategory = {
  id: string
  name: string
  icon: string
  items: PantryItem[]
}

export const CATEGORIES: PantryCategory[] = [
  {
    id: 'spices-herbs',
    name: 'Spices & Herbs',
    icon: '🌿',
    items: [
      { emoji: '🧄', name: 'Garlic' }, { emoji: '🫚', name: 'Ginger' },
      { emoji: '🌶️', name: 'Chili Flakes' }, { emoji: '🌿', name: 'Basil' },
      { emoji: '🧂', name: 'Salt' }, { emoji: '🫙', name: 'Cumin' },
      { emoji: '🌱', name: 'Oregano' }, { emoji: '⚫', name: 'Black Pepper' },
      { emoji: '🟡', name: 'Turmeric' }, { emoji: '🟤', name: 'Cinnamon' },
      { emoji: '🌿', name: 'Rosemary' }, { emoji: '🍃', name: 'Bay Leaf' },
      { emoji: '🌿', name: 'Thyme' }, { emoji: '🫙', name: 'Paprika' },
      { emoji: '🌿', name: 'Parsley' }, { emoji: '🌿', name: 'Cilantro' },
      { emoji: '🟤', name: 'Nutmeg' }, { emoji: '🌿', name: 'Mint' },
    ],
  },
  {
    id: 'fruits',
    name: 'Fruits',
    icon: '🍋',
    items: [
      { emoji: '🍉', name: 'Watermelon' }, { emoji: '🍓', name: 'Strawberry' },
      { emoji: '🍇', name: 'Grapes' }, { emoji: '🥑', name: 'Avocado' },
      { emoji: '🍊', name: 'Orange' }, { emoji: '🍋', name: 'Lemon' },
      { emoji: '🍑', name: 'Peach' }, { emoji: '🍒', name: 'Cherry' },
      { emoji: '🫐', name: 'Blueberry' }, { emoji: '🍍', name: 'Pineapple' },
      { emoji: '🥭', name: 'Mango' }, { emoji: '🍌', name: 'Banana' },
      { emoji: '🍎', name: 'Apple' }, { emoji: '🍐', name: 'Pear' },
      { emoji: '🥝', name: 'Kiwi' }, { emoji: '🍈', name: 'Melon' },
      { emoji: '🥥', name: 'Coconut' },
    ],
  },
  {
    id: 'vegetables',
    name: 'Vegetables',
    icon: '🥬',
    items: [
      { emoji: '🥬', name: 'Spinach' }, { emoji: '🥕', name: 'Carrot' },
      { emoji: '🧅', name: 'Onion' }, { emoji: '🥦', name: 'Broccoli' },
      { emoji: '🍅', name: 'Tomato' }, { emoji: '🥒', name: 'Cucumber' },
      { emoji: '🌽', name: 'Corn' }, { emoji: '🍆', name: 'Eggplant' },
      { emoji: '🫑', name: 'Bell Pepper' }, { emoji: '🥔', name: 'Potato' },
      { emoji: '🥗', name: 'Lettuce' }, { emoji: '🍄', name: 'Mushroom' },
      { emoji: '🌶️', name: 'Green Chili' }, { emoji: '🫘', name: 'Green Beans' },
    ],
  },
  {
    id: 'dairy',
    name: 'Dairy Products',
    icon: '🥛',
    items: [
      { emoji: '🥛', name: 'Milk' }, { emoji: '🧀', name: 'Cheese' },
      { emoji: '🧈', name: 'Butter' }, { emoji: '🍦', name: 'Yogurt' },
      { emoji: '🥛', name: 'Heavy Cream' }, { emoji: '🧀', name: 'Mozzarella' },
      { emoji: '🧀', name: 'Parmesan' }, { emoji: '🧈', name: 'Ghee' },
      { emoji: '🥛', name: 'Buttermilk' }, { emoji: '🍦', name: 'Sour Cream' },
      { emoji: '🧀', name: 'Cream Cheese' }, { emoji: '🧀', name: 'Cottage Cheese' },
    ],
  },
  {
    id: 'sauces',
    name: 'Sauces',
    icon: '🥫',
    items: [
      { emoji: '🥫', name: 'Tomato Sauce' }, { emoji: '🍖', name: 'BBQ Sauce' },
      { emoji: '🌶️', name: 'Hot Sauce' }, { emoji: '🫙', name: 'Soy Sauce' },
      { emoji: '🧄', name: 'Garlic Sauce' }, { emoji: '🌿', name: 'Pesto' },
      { emoji: '🥗', name: 'Ranch' }, { emoji: '🍋', name: 'Lemon Dressing' },
      { emoji: '🟡', name: 'Mustard' }, { emoji: '🟠', name: 'Buffalo Sauce' },
      { emoji: '🟤', name: 'Worcestershire' }, { emoji: '🫒', name: 'Chimichurri' },
      { emoji: '🍅', name: 'Marinara' }, { emoji: '🥜', name: 'Tahini' },
    ],
  },
  {
    id: 'meats',
    name: 'Meats',
    icon: '🥩',
    items: [
      { emoji: '🥩', name: 'Beef Steak' }, { emoji: '🍗', name: 'Chicken' },
      { emoji: '🌭', name: 'Beef Sausage' }, { emoji: '🥓', name: 'Bacon' },
      { emoji: '🍖', name: 'Pork Chop' }, { emoji: '🍗', name: 'Turkey' },
      { emoji: '🥩', name: 'Lamb' }, { emoji: '🍖', name: 'Ham' },
      { emoji: '🌭', name: 'Chorizo' }, { emoji: '🥩', name: 'Ground Beef' },
    ],
  },
  {
    id: 'oils-vinegar',
    name: 'Oils & Vinegar',
    icon: '🫒',
    items: [
      { emoji: '🫒', name: 'Olive Oil' }, { emoji: '🌻', name: 'Sunflower Oil' },
      { emoji: '🥥', name: 'Coconut Oil' }, { emoji: '🧈', name: 'Sesame Oil' },
      { emoji: '🫙', name: 'Apple Cider Vinegar' }, { emoji: '🫙', name: 'Balsamic Vinegar' },
      { emoji: '🫙', name: 'White Vinegar' }, { emoji: '🫙', name: 'Rice Vinegar' },
      { emoji: '🌿', name: 'Avocado Oil' }, { emoji: '🥜', name: 'Peanut Oil' },
    ],
  },
  {
    id: 'rice',
    name: 'Rice',
    icon: '🍚',
    items: [
      { emoji: '🍚', name: 'White Rice' }, { emoji: '🍚', name: 'Brown Rice' },
      { emoji: '🍚', name: 'Basmati Rice' }, { emoji: '🍚', name: 'Jasmine Rice' },
      { emoji: '🍚', name: 'Arborio Rice' }, { emoji: '🍚', name: 'Wild Rice' },
      { emoji: '🍚', name: 'Sticky Rice' }, { emoji: '🍚', name: 'Sushi Rice' },
    ],
  },
  {
    id: 'pasta-noodles',
    name: 'Pasta & Noodles',
    icon: '🍝',
    items: [
      { emoji: '🍝', name: 'Spaghetti' }, { emoji: '🍝', name: 'Penne' },
      { emoji: '🍝', name: 'Fettuccine' }, { emoji: '🍝', name: 'Macaroni' },
      { emoji: '🍝', name: 'Lasagna Sheets' }, { emoji: '🍜', name: 'Ramen Noodles' },
      { emoji: '🍜', name: 'Udon' }, { emoji: '🍜', name: 'Rice Noodles' },
      { emoji: '🍜', name: 'Egg Noodles' }, { emoji: '🍝', name: 'Fusilli' },
    ],
  },
  {
    id: 'flours-baking',
    name: 'Flours & Baking Mix',
    icon: '🫙',
    items: [
      { emoji: '🫙', name: 'All-Purpose Flour' }, { emoji: '🫙', name: 'Whole Wheat Flour' },
      { emoji: '🫙', name: 'Almond Flour' }, { emoji: '🫙', name: 'Coconut Flour' },
      { emoji: '🫙', name: 'Cornstarch' }, { emoji: '🫙', name: 'Bread Flour' },
      { emoji: '🫙', name: 'Cake Flour' }, { emoji: '🫙', name: 'Pancake Mix' },
      { emoji: '🫙', name: 'Biscuit Mix' },
    ],
  },
  {
    id: 'other-grains',
    name: 'Other Grains',
    icon: '🌾',
    items: [
      { emoji: '🌾', name: 'Oats' }, { emoji: '🌾', name: 'Quinoa' },
      { emoji: '🌾', name: 'Barley' }, { emoji: '🌾', name: 'Couscous' },
      { emoji: '🌾', name: 'Bulgur' }, { emoji: '🌾', name: 'Millet' },
      { emoji: '🌾', name: 'Polenta' }, { emoji: '🌾', name: 'Cornmeal' },
    ],
  },
  {
    id: 'lentils-beans',
    name: 'Dried Lentils & Beans',
    icon: '🫘',
    items: [
      { emoji: '🫘', name: 'Red Lentils' }, { emoji: '🫘', name: 'Green Lentils' },
      { emoji: '🫘', name: 'Black Beans' }, { emoji: '🫘', name: 'Kidney Beans' },
      { emoji: '🫘', name: 'Chickpeas' }, { emoji: '🫘', name: 'Navy Beans' },
      { emoji: '🫘', name: 'Pinto Beans' }, { emoji: '🫘', name: 'Split Peas' },
      { emoji: '🫘', name: 'Mung Beans' }, { emoji: '🫘', name: 'Soybeans' },
    ],
  },
  {
    id: 'nuts-seeds',
    name: 'Nuts & Seeds',
    icon: '🥜',
    items: [
      { emoji: '🥜', name: 'Peanuts' }, { emoji: '🌰', name: 'Almonds' },
      { emoji: '🌰', name: 'Walnuts' }, { emoji: '🌰', name: 'Cashews' },
      { emoji: '🌰', name: 'Pistachios' }, { emoji: '🌻', name: 'Sunflower Seeds' },
      { emoji: '🫙', name: 'Chia Seeds' }, { emoji: '🫙', name: 'Flax Seeds' },
      { emoji: '🥥', name: 'Coconut Flakes' }, { emoji: '🌰', name: 'Pecans' },
      { emoji: '🫙', name: 'Sesame Seeds' }, { emoji: '🌰', name: 'Hazelnuts' },
    ],
  },
  {
    id: 'baking-essentials',
    name: 'Baking Essentials',
    icon: '🧁',
    items: [
      { emoji: '🧁', name: 'Baking Soda' }, { emoji: '🧁', name: 'Baking Powder' },
      { emoji: '🍯', name: 'Honey' }, { emoji: '🫙', name: 'Vanilla Extract' },
      { emoji: '🟤', name: 'Brown Sugar' }, { emoji: '⬜', name: 'White Sugar' },
      { emoji: '🫙', name: 'Maple Syrup' }, { emoji: '🍫', name: 'Cocoa Powder' },
      { emoji: '🍫', name: 'Chocolate Chips' }, { emoji: '🥚', name: 'Eggs' },
      { emoji: '🟡', name: 'Yeast' }, { emoji: '🍬', name: 'Powdered Sugar' },
    ],
  },
  {
    id: 'cereals-snacks',
    name: 'Cereals & Snacks',
    icon: '🥣',
    items: [
      { emoji: '🥣', name: 'Cornflakes' }, { emoji: '🥣', name: 'Granola' },
      { emoji: '🍿', name: 'Popcorn' }, { emoji: '🥣', name: 'Muesli' },
      { emoji: '🍪', name: 'Crackers' }, { emoji: '🥜', name: 'Trail Mix' },
      { emoji: '🫙', name: 'Protein Bars' }, { emoji: '🍘', name: 'Rice Cakes' },
      { emoji: '🥣', name: 'Oatmeal' }, { emoji: '🍫', name: 'Granola Bars' },
    ],
  },
  {
    id: 'seafood',
    name: 'Sea Food',
    icon: '🦐',
    items: [
      { emoji: '🐟', name: 'Salmon' }, { emoji: '🐟', name: 'Tuna' },
      { emoji: '🦐', name: 'Shrimp' }, { emoji: '🦀', name: 'Crab' },
      { emoji: '🦞', name: 'Lobster' }, { emoji: '🐟', name: 'Cod' },
      { emoji: '🐟', name: 'Tilapia' }, { emoji: '🦑', name: 'Squid' },
      { emoji: '🐚', name: 'Clams' }, { emoji: '🦪', name: 'Oysters' },
      { emoji: '🐟', name: 'Sardines' }, { emoji: '🐟', name: 'Mackerel' },
    ],
  },
  {
    id: 'add-ons',
    name: 'Add Ons',
    icon: '🧀',
    items: [
      { emoji: '🧀', name: 'Cheese Slices' }, { emoji: '🍯', name: 'Honey' },
      { emoji: '🥜', name: 'Peanut Butter' }, { emoji: '🍓', name: 'Strawberry Jam' },
      { emoji: '🥒', name: 'Pickles' }, { emoji: '🍋', name: 'Lemon Zest' },
      { emoji: '🫒', name: 'Olives' }, { emoji: '🍅', name: 'Sun-dried Tomatoes' },
      { emoji: '🧁', name: 'Whipped Cream' }, { emoji: '🥛', name: 'Condensed Milk' },
      { emoji: '🫙', name: 'Capers' }, { emoji: '🌶️', name: 'Jalapenos' },
    ],
  },
]

export const EXPIRING_ITEMS = [
  { categoryId: 'meats', name: 'Beef Steak', days: 2 },
  { categoryId: 'vegetables', name: 'Spinach', days: 3 },
  { categoryId: 'fruits', name: 'Avocado', days: 5 },
  { categoryId: 'dairy', name: 'Milk', days: 6 },
  { categoryId: 'dairy', name: 'Cheese', days: 9 },
]

export function pantryKey(categoryId: string, itemName: string) {
  return `${categoryId}:${itemName}`
}
