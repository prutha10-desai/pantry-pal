# Pantry Pal — Redesign Audit (Phase 1)

Scope: `frontend/` only. No files have been edited. Backend and `rasa-chatbot/` were read only to confirm which features exist.

---

## 0. Headline findings (read these first)

1. **The app is smaller than the brief assumes.** Several pages listed in the brief do not exist: **Landing, Expiry tracker, Grocery list, standalone Recipe detail, Profile/Settings page, 404**. There is also **no router**. Navigation is a `currentPage` string in `App.jsx` state. See §3 and §7 for what to do about it.
2. **Expiry data is fake.** The "Expiring Soon" cards on the dashboard are hard-coded (Beef Steak "2 days left", Avocado "5 days left"). There is no expiry field in the data model, the API or local storage.
3. **Seven of the 18 component files are dead code.** They are never imported (§4.3). One more, `ChatBot`, is mounted but nothing can navigate to it.
4. **Emoji are used as data, not just decoration.** Every pantry item has an `emoji` field, and it is written into `localStorage` (`recentlyAddedIngredients`). The brief says "no emoji", so they can be hidden in the UI, but the data shape must stay.
5. **Tailwind is the only styling system.** All styling is utility classes inline in JSX. There are no CSS modules, no UI kit, no styled-components. That makes tokenising straightforward: CSS variables plus a Tailwind theme that maps to them.
6. **There is no ESLint config.** Phase 4's "lint" step can only be `vite build` unless we add a linter, which would be a tooling change.

---

## 1. Structure

```
frontend/
├── index.html              # Google Fonts link (Inter + Poppins), emoji favicon, <title>
├── package.json            # React 18, Vite 5, Tailwind 3, framer-motion, lucide-react, axios, three/@react-three/*
├── tailwind.config.js      # theme.extend: colors / fontFamily / boxShadow (green palette)
├── postcss.config.js       # tailwindcss + autoprefixer
├── vite.config.js          # port 3000
├── dist/                   # build output (untracked)
└── src/
    ├── main.jsx            # mounts <App/>, imports index.css
    ├── App.jsx             # auth state, page switch (no router), pantry quantities in localStorage
    ├── apiBase.js          # API base URL resolver
    ├── index.css           # @tailwind layers + small utilities (scrollbar, 3D flip, float, typing caret)
    └── components/         # every page and component lives here, flat
        ├── Login.jsx, Register.jsx
        ├── Home.jsx                 # app shell (sidebar + top bar) AND DashboardContent (named export)
        ├── IngredientsPage.jsx      # pantry page AND the CATEGORIES data (exported)
        ├── RecipeGenerator.jsx      # "Browse Recipes" page (actually AI generate) + its own flip RecipeCard
        ├── SavedRecipes.jsx         # "My Cookbook"
        ├── RecipeModal.jsx          # recipe detail (modal)
        ├── UserProfile.jsx          # avatar dropdown, ProfilePanel, SettingsPanel, NotificationPanel
        ├── About.jsx
        ├── ChatBot.jsx              # mounted, but unreachable
        ├── Background3D.jsx         # fixed animated green gradient + Spline iframe behind everything
        └── (dead) Header, Footer, RecipeCard, RecipeSection, AIChatBot, RecipeChat, LoginScene
```

There are no `pages/`, `layouts/`, `hooks/`, `context/`, `utils/`, `assets/` or `styles/` folders. Shared state is prop-drilled from `App.jsx`.

---

## 2. Styling approach

| Item | Where | Notes |
|---|---|---|
| Tailwind 3 (utility classes inline) | every `.jsx` | The only styling method |
| Tailwind theme | [tailwind.config.js](frontend/tailwind.config.js) | `primary` #22c55e / light #86efac / dark #14532d, `secondary.start/end` #34d399 / #60a5fa, `background` #f8fafc, `card` #fff, `text.primary` #1e293b, `text.secondary` #64748b, `fontFamily.heading` Poppins, `fontFamily.body` Inter, `boxShadow.soft` / `lift` |
| Global stylesheet | [src/index.css](frontend/src/index.css) | `.custom-scrollbar` (gray rgba thumb, 20px radius), `.preserve-3d`, `.backface-hidden`, `.perspective-1000`, `.rotate-y-180`, `.animate-float`, `.typing` |
| Font import | [index.html:9](frontend/index.html#L9) | Inter 400/500/600 + Poppins 500/600/700 |
| Inline `<style>` | [Background3D.jsx:33](frontend/src/components/Background3D.jsx#L33) | `@keyframes gradientAnimation` |
| `style={{}}` props | 12 occurrences | Background gradient, 3D transforms, chat-dot animation delays |
| Animation | framer-motion everywhere | Entry fades, hover lifts and scales, spinning emoji, `layoutId` indicators |
| Icons | lucide-react | Thin-stroke line icons. These fit the new style and can stay |

Not used: CSS modules, SCSS, styled-components, MUI or Chakra. No dark mode is implemented. The Settings "Dark" theme button only sets local state.

---

## 3. Page inventory

Navigation is `currentPage` in [App.jsx:19](frontend/src/App.jsx#L19). There are no URLs.

| "Page" (state key) | File | Purpose | Uses |
|---|---|---|---|
| Login (`!user`, `authMode='login'`) | [Login.jsx](frontend/src/components/Login.jsx) | Email and password login, POST `/auth/login` | framer-motion, Eye/EyeOff. The Google/Apple buttons, "Remember me" and "Forgot password" are **not wired** |
| Register (`authMode='register'`) | [Register.jsx](frontend/src/components/Register.jsx) | Sign-up with a password-match check, POST `/auth/register` | Same as Login |
| App shell | [Home.jsx:210-489](frontend/src/components/Home.jsx#L210-L489) | Collapsible sidebar, top bar with search dropdown (pantry and saved recipes), About/Settings/Bell icons, avatar menu | `UserProfileDropdown`, `SettingsPanel`, `NotificationPanel`, `RecipeModal` |
| Dashboard (`dashboard`) | [Home.jsx:526-727](frontend/src/components/Home.jsx#L526-L727) `DashboardContent` | Six category stat cards with an inline quantity dropdown, "Expiring Soon" (**hard-coded**), "Recently Added" (from localStorage), empty state | `StatCard`, `IngredientDropdown`, `QuantityControl` (local copy) |
| Your Pantry (`ingredients`) | [IngredientsPage.jsx](frontend/src/components/IngredientsPage.jsx) | 17 category cards, an expandable item list with qty/add/remove, add a custom category | `CategoryCard`, `CategoryDropdown`, `IngredientRow`, `QuantityControl` (second copy), `AddCategoryCard` |
| Browse Recipes (`browse`) | [RecipeGenerator.jsx](frontend/src/components/RecipeGenerator.jsx) | Ingredient chips, voice input, diet select, POST `/generate-recipe`, flip card result | Internal `RecipeCard` (flip). "Save Recipe" on the back is **not wired** |
| Saved Recipes (`saved`) | [SavedRecipes.jsx](frontend/src/components/SavedRecipes.jsx) | GET `/my-recipes`, search, diet and level filter pills, masonry grid | `RecipeModal`. Delete calls `alert("coming soon")` |
| Recipe detail | [RecipeModal.jsx](frontend/src/components/RecipeModal.jsx) | Modal: stats, ingredients, numbered steps | Used by Home search and SavedRecipes. "Share" is not wired |
| Profile / Settings | [UserProfile.jsx](frontend/src/components/UserProfile.jsx) | **Popovers, not pages**: avatar menu, ProfilePanel (PUT `/auth/profile`, avatar upload to localStorage), SettingsPanel (theme/language, local state only), NotificationPanel (local state only) | — |
| About (`about`) | [About.jsx](frontend/src/components/About.jsx) | Static marketing and info content | — |
| Chat (`chat`) | [ChatBot.jsx](frontend/src/components/ChatBot.jsx) | AI chat with voice in and out, POST `/chat` | **Unreachable.** Nothing calls `onNavigate('chat')` |

**Pages the brief lists that don't exist:** Landing, Add/Edit item (handled inline in the Pantry page), Expiry tracker, standalone Recipe detail, Grocery list, Profile/Settings page, 404. The backend has no expiry or grocery endpoints and no expiry fields in its models.

---

## 4. Shared components

### 4.1 Real components that are reused
- `RecipeModal`, used by Home search and SavedRecipes.
- `SettingsPanel`, used by the Home top bar and the avatar dropdown.
- `CATEGORIES` data, exported from IngredientsPage and used by Home search.

### 4.2 Duplicated patterns (no shared component exists)
| Pattern | Copies | Where |
|---|---|---|
| Primary button | ~12 distinct class strings, some with gradients and colored shadows | Login, Register, Home ×2, IngredientsPage, RecipeGenerator ×2, ChatBot, UserProfile, RecipeModal, … |
| Text input | ~10 distinct styles | Login, Register, Home search, SavedRecipes search, RecipeGenerator, ChatBot, UserProfile, AddCategoryCard |
| `QuantityControl` | 2 near-identical copies | [Home.jsx:116](frontend/src/components/Home.jsx#L116), [IngredientsPage.jsx:380](frontend/src/components/IngredientsPage.jsx#L380) |
| Category item data | 2 copies that have drifted apart | `CATEGORY_ITEMS` in Home vs `CATEGORIES` in IngredientsPage |
| Card container (`bg-white/70 backdrop-blur rounded-3xl …`) | ~20 | All pages |
| Error banner (red-50 / red-600) | 7 | Login, Register, RecipeGenerator, SavedRecipes, ChatBot, UserProfile, RecipeChat |
| Close (X) icon button | 6 | Home dropdown, IngredientsPage, RecipeModal, UserProfile ×3 |
| Popover panel shell | 5 | UserProfile (Dropdown, Profile, Settings, Notification, NotificationMenu) |
| Segmented toggle (Light/Dark/System, Allow/Mute) | 3 | UserProfile |
| Filter pill | 2 sets | SavedRecipes diet and level |
| Loader | 3 different styles: spinning emoji, bouncing dots, text | RecipeGenerator, SavedRecipes, ChatBot |
| Empty state | 3 | Dashboard Recently Added, SavedRecipes, RecipeChat |
| Recipe card | 3 | `RecipeCard.jsx` (dead), the flip card in RecipeGenerator, the inline card in SavedRecipes |

Missing entirely: toast, table, badge, progress bar, navbar for logged-out visitors.

### 4.3 Dead code (never imported)
`Header.jsx`, `Footer.jsx`, `RecipeCard.jsx`, `RecipeSection.jsx`, `AIChatBot.jsx`, `RecipeChat.jsx`, `LoginScene.jsx`. `LoginScene` is the only user of `three`, `@react-three/fiber` and `@react-three/drei`. `Header` navigates to page keys (`generate`, `recipes`) that don't exist. I plan to **leave these files untouched** and list them for deletion as a separate decision (§7, Q3).

---

## 5. Hard-coded styles

### 5.1 Raw hex values
| File | Values |
|---|---|
| [tailwind.config.js:10-22](frontend/tailwind.config.js#L10-L22) | #22c55e #86efac #14532d #34d399 #60a5fa #f8fafc #ffffff #1e293b #64748b |
| [Background3D.jsx:10](frontend/src/components/Background3D.jsx#L10) | `linear-gradient(135deg, #14532d, #22c55e, #86efac, #bbf7d0)` |
| [Login.jsx:133](frontend/src/components/Login.jsx#L133), [Register.jsx:159](frontend/src/components/Register.jsx#L159) | Google logo #4285F4 #34A853 #FBBC05 #EA4335 (brand mark) |
| [LoginScene.jsx:52-57](frontend/src/components/LoginScene.jsx#L52-L57) (dead) | #ef4444 #fbbf24 #fef3c7 #15803d #b91c1c #d6d3d1 |
| [index.css:25,30](frontend/src/index.css#L25) | rgba(156,163,175,.5), rgba(107,114,128,.8) |

### 5.2 Tailwind palette classes (effectively hard-coded colors)
Out-of-palette hues in use: **gray, green, emerald, teal, red, orange, yellow, blue, indigo, purple, pink, rose, amber, lime, cyan, sky, violet, stone**, plus `white/NN` and `black/40`.
- Heaviest files: `Home.jsx`, `UserProfile.jsx`, `IngredientsPage.jsx`, `About.jsx`, `RecipeModal.jsx`.
- **Colors stored as data:** each entry in `CATEGORIES` has `color` (gradient `from-…-to-…`), `bg` and `ring` class strings ([IngredientsPage.jsx:6-377](frontend/src/components/IngredientsPage.jsx#L6-L377)). `bg` is also persisted to localStorage and re-applied on the Dashboard ([Home.jsx:699](frontend/src/components/Home.jsx#L699)).

### 5.3 Fonts
- `font-heading` (Poppins) appears in ~25 places. `font-body` (Inter) is set on the App and Home roots.
- Weights used: `font-bold` and `font-extrabold` everywhere, `font-light` on gradient words.

### 5.4 Shadows
`shadow-sm/md/lg/xl/2xl`, `shadow-soft`, `shadow-lift`, `shadow-inner`, and **colored shadows** (`shadow-green-200`, `shadow-green-500/30`, `shadow-emerald-200`, `shadow-red-200`, `shadow-blue-200`, `shadow-orange-200`, `shadow-primary/30`). `drop-shadow` is applied to emoji. Roughly 150 shadow usages in total.

### 5.5 Border radius
Mostly `rounded-xl`, `rounded-2xl`, `rounded-3xl` and `rounded-full`, with a few `rounded-lg` / `rounded-md` / `rounded-bl-full`. Chat bubbles use asymmetric corners (`rounded-tr-none`). Everything will move to 2px, with pills kept only for small tags.

### 5.6 Other things the brief bans
- **Gradients:** Background3D; gradient text (`bg-clip-text`) in Dashboard, Pantry and About headings; gradient buttons; gradient avatar; RecipeModal and RecipeGenerator panels.
- **Glassmorphism:** `backdrop-blur-*` on almost every surface (~30).
- **Emoji:** used as icons and decoration throughout (headings, loaders, stat cards, favicon, error prefix "⚠️").
- **External decoration:** Spline iframe ([Background3D.jsx:20](frontend/src/components/Background3D.jsx#L20)), transparenttextures.com pattern ([SavedRecipes.jsx:192](frontend/src/components/SavedRecipes.jsx#L192)), Unsplash pizza photo on Login and Register.

---

## 6. Risks

| # | Risk | Detail | Mitigation |
|---|---|---|---|
| R1 | **Conditional class names tied to state** | Active sidebar item, selected category, `qty > 0` rows, `isListening` mic, filter pills, theme toggles, `isFlipped` card | Keep every condition. Only swap the class values |
| R2 | **3D flip card relies on CSS** | `RecipeGenerator` RecipeCard uses `preserve-3d`, `backface-hidden` and inline `rotateY(180deg)` to work | Keep the `index.css` 3D utilities and the inline transforms. Restyle the faces only |
| R3 | **Dynamic Tailwind classes from data** | `${category.color}`, `${category.ring}/30` (this one never actually compiles; Tailwind can't see dynamic strings), `item.bg` read from **localStorage** | Stop rendering those fields and keep them in the data. Old localStorage entries stay harmless |
| R4 | **framer-motion `layoutId` and `layout`** | `activeTab`, `activeIndicator`, category grid `layout`. Removing elements can cause layout jumps | Keep the motion wrappers. Tone the effects down to opacity and small translate, and drop the scale, rotate and wobble |
| R5 | **Outside-click handlers depend on ref nesting** | Home search, header panels and the avatar dropdown use `ref.contains()` | Don't restructure the DOM around refs. If wrapper elements change, keep the refs on the same containers |
| R6 | **Fixed heights** | Login `h-[600px]`, Register `h-[700px]`, ChatBot `h-[calc(100vh-140px)]`, Home `h-screen` + `overflow-hidden` on the App root | Will clip on short or mobile screens. Switch to `min-h` where it is safe |
| R7 | **Sidebar is open by default on mobile** | `w-72` with no breakpoint logic, so it takes most of a 375px screen. Top-bar search is `hidden md:flex` | Fix with CSS and default the sidebar closed below `md`. This touches the initial value of `isSidebarOpen`, which I'd treat as a layout fix, not a feature change |
| R8 | **Background3D sits behind every screen** | External iframe plus animated gradient at `-z-50` | Replace it with a flat ivory background |
| R9 | **Brand logos** | Google's multicolor G and the Apple mark | See Q4 |
| R10 | **Accessibility gaps** | Inputs have placeholders but no labels. Icon-only buttons lack `aria-label` (menu, info, settings, bell, close, ±, mic, send). Clickable `div`s (StatCard, CategoryCard, AddCategoryCard, saved recipe cards). Touch targets of 28–32px (QuantityControl, add/remove, password eye) | Fix during the restyle: add labels and aria attributes, convert to `<button>` where it doesn't change behaviour, enlarge hit areas |
| R11 | **No linter, no tests** | Only `vite build` can verify. Functional checks will be manual | Run `vite build` after every commit and click through each flow |
| R12 | **Unrelated bugs found while reading** (I won't touch these unless you ask) | `ChatBot` greets with `user.name`, but the user object has `username`. In `RecipeGenerator`, the speech `useEffect` re-creates recognition on every ingredient change. `SavedRecipes` uses `col-span-full` inside CSS `columns` | Listed only. No change planned |

---

## 7. Questions before Phase 2

**Q1. Missing pages (Landing, Expiry, Grocery list, 404, Settings page).** Building them is new functionality, which the brief rules out. Options:
- **(a) Recommended:** Restyle only what exists. Add a **public Landing page** as the logged-out entry, linking to Login and Register. That needs one extra `authMode` value in `App.jsx`, with no router and no API changes. Skip Expiry, Grocery and 404.
- (b) Restyle only what exists, with no Landing page.
- (c) Also build Expiry and Grocery views. These would need new data (expiry dates, a list model), which is a feature change.

**Q2. Expiry badges.** The only expiry UI is the hard-coded dashboard block. Should I restyle it in place with the new badge component and keep the fake data, or leave its content alone and only reskin it? (Same thing, really. I'll restyle it in place unless you say otherwise.)

**Q3. Dead files** (Header, Footer, RecipeCard, RecipeSection, AIChatBot, RecipeChat, LoginScene). Delete them in a separate commit, or leave them untouched? Deleting LoginScene would also let us drop `three` and `@react-three/*` from `package.json`.

**Q4. Google and Apple buttons.** Keep the official multicolor Google G (allowed by the brief as a brand exception), or render both marks monochrome in ink?

**Q5. Emoji.** The plan is to hide emoji in the UI everywhere (icons become lucide line icons or nothing) while keeping the `emoji` fields in the data and localStorage. OK?

**Q6. Motion.** The plan is to keep framer-motion for subtle fades and slides only, and remove the spinning, wobbling and scale-on-hover effects. OK?

Once you confirm, Phase 2 starts with `index.html` fonts, `src/styles/tokens.css` (CSS variables), the Tailwind theme mapped to those variables, and a small `src/components/ui/` set: Button, Input, Card, Badge, Eyebrow, EmptyState, Modal shell, ProgressBar.
