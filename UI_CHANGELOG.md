# UI Changelog — Neo-Market redesign

Branch: `redesign/neo-market`. Visual-only redesign of the frontend. API calls, auth/JWT, Gemini calls, state, validation, data models and handlers are unchanged except where noted under **Behaviour notes**.

## Decisions applied (from UI_AUDIT.md §8)
| Q | Decision |
|---|---|
| Q1 | Landing is the new logged-out default via `authMode = 'landing'`. No router was added. |
| Q2 | Pantry keeps the original stepper + Add + Remove, and adds **Clear** and **Save** buttons. |
| Q3 | IN PANTRY / MISSING tags were skipped. The existing `RecipeChat` is mounted as "Ask the chef". |
| Q4 | The flip card is kept and restyled. |
| Q5 | Saved recipe cards show a non-interactive saffron "saved" badge. The existing Delete button and the inert "Save Recipe" button are kept. |
| Q6 | The dashboard expiry block keeps its two hard-coded items. The Gemini card is static copy that links to Browse Recipes. Google and Apple marks are monochrome. Social buttons, Remember me and Forgot password are still not wired. |
| Q7 | No ESLint was added. `npm run build` is the only check. |
| Q8 | `Background3D.jsx` was deleted, along with its Spline iframe and animated gradient. The 6 remaining dead files are untouched (see below). |

## Files

### New
| File | What |
|---|---|
| `frontend/src/components/ui/Button.jsx` | `Button` (primary / secondary / danger / ink), `IconButton` (44px, aria-label) |
| `frontend/src/components/ui/Field.jsx` | `Input`, `Select`: label above, 2px ink border, optional leading/trailing slot |
| `frontend/src/components/ui/Card.jsx` | Outlined card with hard-shadow presets |
| `frontend/src/components/ui/Sticker.jsx` | Lucide icon in a pastel circle |
| `frontend/src/components/ui/Chip.jsx` | `Chip`, `FilterChip` (pistachio for diet, saffron for level, `aria-pressed`) |
| `frontend/src/components/ui/ExpiryTag.jsx` | ≤2 days tomato, 3–6 days saffron, otherwise outlined "fresh" |
| `frontend/src/components/ui/Misc.jsx` | `Accent`, `SectionLabel`, `Logo`, `Marquee`, `Popover`, `Notice` |
| `frontend/src/components/ui/icons.jsx` | Custom `Watermelon` and `Jar` icons, plus an icon and tone for each of the 17 pantry categories |
| `frontend/src/components/ui/index.js` | Barrel export |
| `frontend/src/components/Landing.jsx` | New landing page (11 sections). Reviews use placeholder text. |
| `frontend/src/components/SiteFooter.jsx` | Marketing footer, ink or tomato variant |
| `frontend/src/components/AuthLayout.jsx` | Shared Login/Signup shell, social buttons, password toggle |
| `frontend/public/favicon.svg` | Leaf favicon, replacing the emoji favicon |
| `UI_AUDIT.md`, `UI_CHANGELOG.md` | Docs |

### Changed
| File | What |
|---|---|
| `frontend/tailwind.config.js` | Neo-Market tokens (colors, fonts, hard shadows, dot patterns, marquee/spin animations). This is the only place raw hex values live. |
| `frontend/index.html` | Fraunces, Inter and DM Mono fonts; new favicon |
| `frontend/src/index.css` | Cream body, global saffron focus ring, `.headline` / `.mono-label`, reduced-motion rules. The unused `.typing` and `.animate-float` were removed. The flip-card 3D utilities are kept. |
| `frontend/src/App.jsx` | `authMode` defaults to `'landing'` and renders `<Landing>`; passes `onBackHome` to Login/Register and `onNavigate` to SavedRecipes; wraps the app in `MotionConfig reducedMotion="user"`; drops `Background3D` |
| `frontend/src/components/Login.jsx`, `Register.jsx` | Restyled inside AuthLayout. Submit logic is identical. |
| `frontend/src/components/Home.jsx` | Ink sidebar becomes a drawer below 1024px; paper topbar; dashboard restyled. Item data is unchanged. |
| `frontend/src/components/UserProfile.jsx` | Profile menu, My Profile, Settings and Notifications use the shared Popover; radio cards for Theme and mode |
| `frontend/src/components/IngredientsPage.jsx` | Category tiles; checkbox chips; Clear and Save buttons. `CATEGORIES` data is unchanged. |
| `frontend/src/components/RecipeGenerator.jsx` | Ink hero, chip field, flip card restyled and keyboard-operable, `RecipeChat` mounted. The emoji-only `getIngredientIcon` was removed. |
| `frontend/src/components/RecipeChat.jsx` | Restyled "Ask the chef" panel. Logic is unchanged. |
| `frontend/src/components/SavedRecipes.jsx` | Filter box, recipe cards, empty state. CSS columns replaced with a grid. |
| `frontend/src/components/RecipeModal.jsx` | Restyled modal with `role="dialog"` |
| `frontend/src/components/About.jsx` | Restyled; emoji replaced with stickers. Copy is unchanged. |
| `frontend/src/components/ChatBot.jsx` | Restyled; 👋 removed from the greeting. Still unreachable, as before. |

### Deleted
- `frontend/src/components/Background3D.jsx`

## Behaviour notes (UI-level additions)
- **Landing**: a new screen before Login. "Back to home" on the auth pages returns to it, and footer product links go to its sections.
- **Pantry Clear** calls the existing `handleRemove` for each of the open category's items. **Save** closes the panel, because changes were already saved on every click.
- **Ask the chef**: `RecipeChat` (existing endpoints `GET/POST /recipe-chat`) is now visible beside a generated recipe.
- **Dashboard**: "Find a recipe →" and "Generate a recipe" navigate to Browse Recipes. The Saved Recipes empty state also has a "Generate a recipe" button.
- **Sidebar drawer** below 1024px (overlay, Escape closes it). At 1024px and up the old collapse toggle still works.
- **Accessibility**: labels on every input, `aria-label` on icon-only buttons, 44px targets, the flip card works with Enter and Space, and reduced motion is respected (marquees, spinning badge, framer-motion).

## Left untouched on purpose
- **Dead files** (never imported; they still contain old styles, emoji and hex): `Header.jsx`, `Footer.jsx`, `RecipeCard.jsx`, `RecipeSection.jsx`, `AIChatBot.jsx` and `LoginScene.jsx` (the only user of `three` and `@react-three/*`). They are awaiting a delete-or-keep decision. `RecipeChat.jsx` was on the audit's dead list but is now in use.
- **Emoji and old color classes inside data**: the `emoji`, `icon`, `color`, `bg` and `ring` fields in `CATEGORIES` / `CATEGORY_ITEMS`, plus the `handleAdd` fallbacks. The UI no longer renders them, but they are persisted to localStorage, so the data shape is kept.
- **Hard-coded content** that the redesign kept: the expiry items and the flip card's "30 mins / 450 kcal".
- **Unrelated bugs** listed in UI_AUDIT.md §7.7.

## Verification
- `npm run build` passes. There is no linter in the project.
- Headless Edge screenshots were checked at 375, 768 and 1440 for Landing, and at 375 and 1440 for Login, Signup, Dashboard, Pantry (closed and open), Browse Recipes (with a result and chat), Saved Recipes (full and empty), Recipe modal, About, Settings, profile menu, My Profile and Notifications. No horizontal scroll at 375.
- **Not run:** the end-to-end click-through against a real backend (signup/login/logout, pantry save, Gemini generation, chat, profile save). Those flows' code paths were not changed, but they still need a manual pass with the backend running.
