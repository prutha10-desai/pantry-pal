import {
  Leaf, Cherry, Carrot, Milk, Droplets, Beef, Droplet, Soup, UtensilsCrossed,
  Croissant, Wheat, Bean, Nut, Cake, Popcorn, Fish, Egg,
} from 'lucide-react';

/* Two custom line icons drawn to match Lucide (24px grid, round caps). */
const svgProps = ({ strokeWidth = 2, className = '' }) => ({
  xmlns: 'http://www.w3.org/2000/svg',
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className,
  'aria-hidden': true,
});

export function Watermelon(props) {
  return (
    <svg {...svgProps(props)}>
      <path d="M2.5 8.5a9.5 9.5 0 0 0 19 0Z" />
      <path d="M5.5 8.5a6.5 6.5 0 0 0 13 0" />
      <path d="M9.5 11.5v.01M14.5 11.5v.01M12 14v.01" />
    </svg>
  );
}

export function Jar(props) {
  return (
    <svg {...svgProps(props)}>
      <rect x="7" y="2" width="10" height="4" rx="1" />
      <path d="M6 9a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3Z" />
      <path d="M6 12h12M6 17h12" />
    </svg>
  );
}

/* One icon + pastel tone per pantry category (ids from IngredientsPage CATEGORIES). */
export const CATEGORY_VISUALS = {
  'spices-herbs':      { icon: Leaf,            tone: 'bg-pistachio', name: 'Spices & Herbs' },
  fruits:              { icon: Cherry,          tone: 'bg-blush',     name: 'Fruits' },
  vegetables:          { icon: Carrot,          tone: 'bg-mint',      name: 'Vegetables' },
  dairy:               { icon: Milk,            tone: 'bg-paper',     name: 'Dairy Products' },
  sauces:              { icon: Droplets,        tone: 'bg-blush',     name: 'Sauces' },
  meats:               { icon: Beef,            tone: 'bg-blush',     name: 'Meats' },
  'oils-vinegar':      { icon: Droplet,         tone: 'bg-butter',    name: 'Oils & Vinegar' },
  rice:                { icon: Soup,            tone: 'bg-mint',      name: 'Rice' },
  'pasta-noodles':     { icon: UtensilsCrossed, tone: 'bg-butter',    name: 'Pasta & Noodles' },
  'flours-baking':     { icon: Croissant,       tone: 'bg-butter',    name: 'Flours & Baking Mix' },
  'other-grains':      { icon: Wheat,           tone: 'bg-saffron',   name: 'Other Grains' },
  'lentils-beans':     { icon: Bean,            tone: 'bg-pistachio', name: 'Dried Lentils & Beans' },
  'nuts-seeds':        { icon: Nut,             tone: 'bg-butter',    name: 'Nuts & Seeds' },
  'baking-essentials': { icon: Cake,            tone: 'bg-blush',     name: 'Baking Essentials' },
  'cereals-snacks':    { icon: Popcorn,         tone: 'bg-saffron',   name: 'Cereals & Snacks' },
  seafood:             { icon: Fish,            tone: 'bg-mint',      name: 'Sea Food' },
  'add-ons':           { icon: Egg,             tone: 'bg-butter',    name: 'Add Ons' },
};

export const DEFAULT_VISUAL = { icon: Jar, tone: 'bg-cream' };

export const getCategoryVisual = (id) => CATEGORY_VISUALS[id] || DEFAULT_VISUAL;

export const getCategoryVisualByName = (name) =>
  Object.values(CATEGORY_VISUALS).find((v) => v.name === name) || DEFAULT_VISUAL;
