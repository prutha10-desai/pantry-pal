# Pantry Pal — UI Audit (Step 1, Neo-Market redesign)

Read-only pass over `frontend/`. **No source files were changed.** The backend was read only to confirm which features exist.
This supersedes the earlier `REDESIGN_AUDIT.md`, which was written for a different brief. Its findings were re-checked against the code and still hold.

---

## 0. Read this first: the brief vs the code

Most of the brief maps cleanly onto the code. The items below **don't**: doing them as written would change logic or add features, which the brief forbids. Each needs a decision before Step 2 (see §8).

| # | Brief says | Code actually does |
|---|---|---|
| A | Landing at route `/`, links to `/login` and `/signup` | **There is no router.** [App.jsx](frontend/src/App.jsx) picks the screen from `user` + `authMode` state (`'login'`/`'register'`) and `currentPage` state. There are no URLs at all. |
| B | Pantry: "checkbox chips (selected = pistachio) with Clear and Save buttons" | Each item has a **0–9 quantity stepper + Add (✓) + Remove (trash)**. Changes save instantly to `localStorage` via `App` state. There is no Clear/Save step. |
| C | Browse Recipes: ingredients tagged **IN PANTRY / MISSING** | `RecipeGenerator` never receives pantry data (`quantities` isn't passed in). Tagging would be new logic. |
| D | Browse Recipes: **"Ask the chef" chat panel** next to the result | Not rendered. A working component exists, [RecipeChat.jsx](frontend/src/components/RecipeChat.jsx) (calls `GET/POST /recipe-chat`, endpoints exist), but it is **never imported**. |
| E | Result card with step circles, meta pills | The result is a **3D flip card** (front: overview, back: steps), toggled by click. Time "30 mins" and "450 kcal" are **hard-coded**, not from the API. |
| F | "Save to cookbook" in the verify list; saffron bookmark button on cards | The backend **auto-saves every generated recipe** (`saveGeneratedRecipe` in `generateRecipe`). The "Save Recipe" button on the flip card has no handler. The Saved Recipes cards have a **Delete** button that only calls `alert("coming soon")`. There is no bookmark logic. |
| G | Expiry tags (≤2 days tomato, 3–6 saffron), "Greek yogurt 6 days" | **Expiry is fake.** The Dashboard shows two hard-coded cards (Beef Steak 2 days, Avocado 5 days). There is no expiry field anywhere in the data, localStorage or API. |
| H | Login: Remember me, Forgot password, Google, Apple | They exist as markup only. The checkbox, `href="#"` link and both social buttons have **no handlers**. |
| I | Sidebar becomes a drawer below 1024px | The sidebar collapses between `w-72` and `w-20` via `isSidebarOpen` (default `true`) and has no breakpoint logic. |
| J | Topbar "Bell with a tomato dot" + Notifications popover | ✓ exists, local state only. |
| K | Settings: Theme + Language | ✓ exists. Both are **local `useState` only**: picking "Dark" or a language does nothing app-wide. There is no dark mode. |
| L | Dashboard "Gemini AI suggests" card | **Doesn't exist.** It would be new content. |
| M | About: "Five steps", tech stack | ✓ exists (5 steps, Frontend/Backend lists). |

---

## 1. Routes / pages

Navigation is state, not URLs ([App.jsx:17-19](frontend/src/App.jsx#L17-L19)):

| Screen | State | File |
|---|---|---|
| Login | `!user && authMode==='login'` (the **default logged-out screen**) | [Login.jsx](frontend/src/components/Login.jsx) |
| Signup | `!user && authMode==='register'` | [Register.jsx](frontend/src/components/Register.jsx) |
| App shell (sidebar + topbar) | `user` | [Home.jsx:210-489](frontend/src/components/Home.jsx#L210-L489), default export `Home` |
| Dashboard | `currentPage==='dashboard'` | [Home.jsx:526-727](frontend/src/components/Home.jsx#L526-L727), named export `DashboardContent` |
| Your Pantry | `'ingredients'` | [IngredientsPage.jsx](frontend/src/components/IngredientsPage.jsx) (also exports `CATEGORIES`, the 17 categories) |
| Browse Recipes | `'browse'` | [RecipeGenerator.jsx](frontend/src/components/RecipeGenerator.jsx) |
| Saved Recipes / My Cookbook | `'saved'` | [SavedRecipes.jsx](frontend/src/components/SavedRecipes.jsx) |
| About | `'about'` (Info button in the topbar) | [About.jsx](frontend/src/components/About.jsx) |
| Chat | `'chat'` | [ChatBot.jsx](frontend/src/components/ChatBot.jsx). Mounted but **unreachable**: nothing navigates to `'chat'` |
| Recipe detail (modal) | `selectedRecipe` | [RecipeModal.jsx](frontend/src/components/RecipeModal.jsx), opened from topbar search and Saved Recipes |

### Popovers (all in [UserProfile.jsx](frontend/src/components/UserProfile.jsx))
| Popover | Component | Opened from | Logic |
|---|---|---|---|
| Settings | `SettingsPanel` (L298) | topbar gear **and** profile menu | `theme` (Light/Dark/System) + `language` (5 options), local state |
| Notifications | `NotificationPanel` (L379) | topbar bell | `mode` allow/mute, local state |
| Notification submenu | `NotificationMenu` (~L428) | hover on "Notification" in profile menu | same, closes on pick |
| Profile menu | `DropdownMenu` (L457) | avatar button | My Profile / Settings / Notification / **Log Out** |
| My Profile | `ProfilePanel` (~L170) | profile menu | form → `PUT /auth/profile`; avatar upload/initials/remove → `localStorage pp_<id>` via `AvatarWithActions` |

Outside-click closing relies on refs: `searchRef`, `headerPanelRef` (Home), `containerRef` (UserProfileDropdown) and `menuRef` (avatar actions). **Restyled markup must keep these refs on the same wrapping elements.**

---

## 2. Shared components

There is **no shared UI layer**. Everything lives flat in `src/components/`, styled inline, with duplicated patterns:

| Pattern | Where it's duplicated |
|---|---|
| Sidebar | `SidebarItem` + aside in Home.jsx (only one copy) |
| Topbar | header in Home.jsx (search dropdown, 3 icon buttons, `UserProfileDropdown`) |
| Buttons | ~12 different class strings (gradients, colored shadows) across every page |
| Inputs | ~10 styles. **No `<label>`s anywhere**, placeholders only |
| Cards | `bg-white/70 backdrop-blur rounded-3xl …` ~20 times |
| Chips | ingredient chips (RecipeGenerator), filter pills (SavedRecipes, 2 sets), meta pills |
| Quantity stepper | `QuantityControl`, **2 copies** (Home.jsx:116, IngredientsPage.jsx:380), 28px buttons |
| Category tiles | `StatCard` (Dashboard), `CategoryCard` + `AddCategoryCard` (Pantry) |
| Modals | `RecipeModal` only |
| Popover shell | 5 copies in UserProfile.jsx |
| Segmented toggles | Theme ×1, Allow/Mute ×2 |
| Loaders | spinning 🍳 emoji (RecipeGenerator, SavedRecipes), bouncing dots (ChatBot), text |
| Empty states | Dashboard "Recently Added", SavedRecipes "No recipes found 🍃" |
| Error banner | red-50/red-600, 7 copies |
| Background | `Background3D`: fixed animated green gradient + **external Spline iframe** behind every screen |

**Dead files (never imported):** `Header.jsx`, `Footer.jsx`, `RecipeCard.jsx`, `RecipeSection.jsx`, `AIChatBot.jsx`, `RecipeChat.jsx` (see §0-D), `LoginScene.jsx` (the only user of `three` / `@react-three/*`).

---

## 3. How styles are written now

- **Tailwind 3 utilities inline in JSX.** It is the only styling method: no CSS modules, styled-components or UI kit.
- [tailwind.config.js](frontend/tailwind.config.js) `theme.extend`: `primary` (#22c55e / light #86efac / dark #14532d), `secondary.start/end` (#34d399 / #60a5fa), `background` #f8fafc, `card` #ffffff, `text.primary` #1e293b, `text.secondary` #64748b, `fontFamily.heading` Poppins, `fontFamily.body` Inter, `boxShadow.soft` / `lift`.
- [index.css](frontend/src/index.css): `.typing` caret, `.custom-scrollbar` (rgba grays), 3D helpers (`.preserve-3d`, `.backface-hidden`, `.perspective-1000`, `.rotate-y-180`, **needed by the flip card**), `.animate-float`.
- Inline `<style>` with `@keyframes gradientAnimation` in Background3D. ~12 `style={{}}` props (gradient, 3D transforms, chat-dot delays).
- **framer-motion** everywhere: entry fades, hover scale/tilt/rotate, infinite emoji wobble/spin, `layoutId` indicators (`activeTab`, `activeIndicator`), `layout` grids.
- **lucide-react** is already installed (v0.303). It has every icon the brief needs except possibly a few food glyphs (see §6).
- **Mobile:** fixed heights (`h-[600px]` Login, `h-[700px]` Register), `overflow-hidden` on the App root, sidebar open by default at 375px, topbar search `hidden md:flex`.
- **No ESLint config and no `lint` script.** Only `vite build` exists (see §8 Q7).

---

## 4. Every hard-coded color

**Raw hex** (excluding the dead `LoginScene.jsx`):
| File | Values |
|---|---|
| tailwind.config.js | #22c55e #86efac #14532d #34d399 #60a5fa #f8fafc #ffffff #1e293b #64748b |
| Background3D.jsx:10 | #14532d #22c55e #86efac #bbf7d0 (animated gradient) |
| Login.jsx:133, Register.jsx:159 | Google "G" #4285F4 #34A853 #FBBC05 #EA4335 |
| index.css:25,30 | rgba(156,163,175,.5), rgba(107,114,128,.8) |

**Tailwind palette classes** (hard-coded in effect): gray, green, emerald, teal, red, orange, yellow, blue, indigo, purple, pink, rose, amber, lime, cyan, sky, violet, stone, plus `white/NN` and `black/40`. Colored shadows: `shadow-green-200`, `shadow-green-500/30`, `shadow-red-200`, `shadow-blue-200`, `shadow-orange-200`, `shadow-primary/30` and others.

**Colors stored as data:** every `CATEGORIES` entry has `color` (gradient), `bg` and `ring` class strings. `bg` is **written to `localStorage`** (`recentlyAddedIngredients`) and re-applied on the Dashboard ([Home.jsx:699](frontend/src/components/Home.jsx#L699)). The plan: stop *rendering* these fields, keep the data shape.

**Gradients:** Background3D; gradient text (`bg-clip-text`) in Dashboard/Pantry headings; gradient buttons; gradient avatar; flip-card and SavedRecipes image areas; CategoryCard selected state. **Glassmorphism:** `backdrop-blur-*` on ~30 surfaces. **External images:** Unsplash pizza (Login/Register), transparenttextures.com pattern (SavedRecipes), Spline iframe.

---

## 5. Every emoji

| File | Count | Where |
|---|---|---|
| IngredientsPage.jsx | 219 | `CATEGORIES[].icon` + every `items[].emoji` (data). `📦` fallback for custom categories and recently added |
| Home.jsx | 83 | `CATEGORY_ITEMS` data (a second, drifted copy); StatCard icons 🧄🧀🍖🥬🍉🥫; spinning 🥦 in the headline; ⚠️ "Expiring Soon"; 🥩🥑 expiry cards; 🥗 empty state; `{ing.emoji}` in search results and Recently Added |
| RecipeGenerator.jsx | 17 | `getIngredientIcon()` map on chips; 🍽️ card face; 🍳 loader; ✨ in "Generate Recipe ✨"; "↻" |
| About.jsx | 14 | 🍳 hero; ✨🔧⚙️ in headings; 🤖💬🔐🔍🥗📱 feature icons; 📧💬🐦 contact; ❤️ footer |
| SavedRecipes.jsx | 3 | 🍳 loader, 🍃 empty state, 🥗 card image |
| RecipeModal.jsx | 3 | header and section decorations |
| Login.jsx / Register.jsx | 1 each | ⚠️ error prefix |
| ChatBot.jsx | 1 | |
| index.html | favicon | URL-encoded 🍳 SVG |
| Dead files | ~22 | AIChatBot, Header, Footer, RecipeCard, RecipeSection, RecipeChat |

**Emoji are data.** `item.emoji` is persisted in `localStorage.recentlyAddedIngredients`. The plan: replace them **in rendering** with Lucide stickers mapped by category (and by item where a fitting icon exists), and leave the data fields untouched.

---

## 6. Fonts

- Loaded in [index.html:9](frontend/index.html#L9): **Inter 400/500/600**, **Poppins 500/600/700**.
- `font-heading` (Poppins) ×29, `font-body` (Inter) ×2 (App and Home roots).
- Weights: `font-bold` ×78, `font-semibold` ×38, `font-medium` ×45, `font-extrabold` ×1, `font-light` ×2 (gradient accent words).
- **Neo-Market swap:** Poppins → Fraunces (`font-display`), Inter stays (`font-sans`), add DM Mono (`font-mono`).

---

## 7. Risks to watch during the restyle

1. **Conditional classes tied to state** (active nav, selected category, `qty > 0`, `isListening`, filter pills, theme/mode toggles, `isFlipped`): keep every condition, swap only the class values.
2. **Flip card** depends on the `index.css` 3D utilities + inline `rotateY`. Keep both if the flip stays (§8 Q4).
3. **Dynamic data classes** (`category.color`, `category.ring`, `item.bg`): stop rendering them; old localStorage values become harmless.
4. **Outside-click refs** (§1): keep them on the same containers.
5. **The sidebar drawer below 1024px** needs a viewport-aware default for `isSidebarOpen` plus an overlay. That is layout state, not feature logic, but it does touch state.
6. **Accessibility gaps to fix while restyling:** no input labels; icon-only buttons without `aria-label` (menu, info, settings, bell, close, ±, mic, add, eye); clickable `div`s (StatCard, CategoryCard, AddCategoryCard, recipe cards, flip card); 28–32px touch targets.
7. **Unrelated bugs, noted but not touched:** `ChatBot` uses `user.name` (the field is `username`); the speech `useEffect` in RecipeGenerator re-creates recognition on every ingredient change; SavedRecipes uses `col-span-full` inside CSS `columns`.
8. **Uncommitted change:** `frontend/package-lock.json` has an existing 12-line diff that isn't mine. I'll leave it out of my commits.

---

## 8. Decisions needed before "go"

**Q1. Landing + `/`, `/login`, `/signup` (§0-A).**
- **(a) Recommended:** keep the state-based navigation and add `authMode = 'landing'` as the new logged-out default. The Landing CTAs call `setAuthMode('login' | 'register')`, and "Back to home" sets `'landing'`. No new dependency, no URL changes, auth logic untouched.
- (b) Add `react-router-dom` with real `/`, `/login`, `/signup` URLs. This matches the brief literally, but it is a routing change and needs SPA rewrites on Vercel.

**Q2. Pantry item UI (§0-B).** Keep the existing stepper + Add + Remove behaviour and restyle it as chips (pistachio when qty > 0, stepper inside). **No Clear/Save buttons**, because they would introduce a draft/commit flow that doesn't exist. OK?

**Q3. Browse Recipes extras (§0-C, D).**
- IN PANTRY / MISSING tags: **skip** (recommended, it needs new matching logic), or add it as a read-only comparison against `quantities`?
- "Ask the chef" panel: **mount the existing `RecipeChat` component** under the result (recommended: existing component, existing endpoint, restyled only), or skip it?

**Q4. Recipe result layout (§0-E).** Replace the flip card with one flat card (meta pills, ingredients, numbered step circles), as the brief describes. That removes the flip interaction. Alternatively, keep the flip and restyle both faces. Recommend: flat card. Also remove the fake "30 mins / 450 kcal", or keep them?

**Q5. Cookbook buttons (§0-F).** The saffron "bookmark" on Saved Recipes cards has nothing to do, since recipes are already saved. Options: render it as a non-interactive "saved" badge (recommended), or keep the existing Delete button (still an alert) restyled. And the dead "Save Recipe" button on the generator: drop it, or keep it inert?

**Q6. Fake or decorative content (§0-G, H, L).**
- Expiry cards: restyle the existing hard-coded cards with `ExpiryTag` and add "Greek yogurt · 6 days" to match the brief? (Still fake data. Recommend restyling only the existing two cards, no new fake rows.)
- Dashboard "Gemini AI suggests" card: static decorative copy that links to Browse Recipes, or skip it?
- Google/Apple/Remember/Forgot: restyle as-is (still inert). Google "G": keep brand colors (needs a hex exception to the "no hex outside config" rule) or go monochrome ink? Recommend monochrome.

**Q7. Lint.** There is no linter. Should I add ESLint (dev dependency + config + `lint` script) so Step 6 can run it, or treat `npm run build` as the only gate?

**Q8. Dead files + `Background3D`.** Delete the 7 dead files (and drop the `three` / `@react-three/*` deps) in a separate commit, or leave them? `Background3D` (Spline iframe + gradient) will be replaced by the cream background either way.

**Q9. Theme radio cards.** "Light & dark" is advertised on the landing page, but the Dark setting does nothing (§0-K). Keep the claim (the setting exists), or change the card copy so it doesn't promise a dark mode?

Reply "go" (plus any overrides to the recommended answers) and I'll start Step 2.
