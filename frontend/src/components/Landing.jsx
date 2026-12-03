import { useEffect } from 'react';
import {
  ArrowRight, Sparkles, Mic, ChefHat, Bell, Leaf, Carrot, Cherry, Milk, Beef, Apple,
  Clock, MessageCircle, Bookmark, Salad, ShieldCheck, SunMoon, BellRing, Smartphone,
  Star, User, MessageSquareQuote, Plus, X,
} from 'lucide-react';
import {
  Button, Sticker, ExpiryTag, Accent, SectionLabel, Logo, Marquee, Chip,
  Watermelon, Jar, CATEGORY_VISUALS,
} from './ui';
import SiteFooter from './SiteFooter';

const SIDE_PAD = 'px-[clamp(24px,7vw,120px)]';
const WRAP = 'mx-auto w-full max-w-[1320px]';

const ANNOUNCEMENTS = [
  'AI recipes by Google Gemini',
  '17 pantry categories',
  'Expiry alerts',
  'Ask the chef chat',
  'Voice input',
];

const MARQUEE_INGREDIENTS = [
  'Tomatoes', 'basil', 'Garlic', 'lemons', 'Spinach', 'feta', 'Chickpeas', 'ginger',
  'Avocado', 'paprika', 'Mushrooms', 'honey',
];

const NAV_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#how', label: 'How it works' },
  { href: '#pantry', label: 'Pantry' },
  { href: '#about', label: 'About' },
];

const STEPS = [
  { icon: Jar, tone: 'bg-butter', title: 'Fill your pantry', text: 'Tick off what is on your shelves across 17 categories.', tilt: '-rotate-3' },
  { icon: Salad, tone: 'bg-pistachio', title: 'Pick your diet', text: 'Vegetarian, vegan, keto, paleo, or anything goes.', tilt: 'rotate-2' },
  { icon: Sparkles, tone: 'bg-saffron', title: 'Generate', text: 'Gemini writes a recipe around what you already have.', tilt: '-rotate-2' },
  { icon: MessageCircle, tone: 'bg-blush', title: 'Chat & tweak', text: 'Ask the chef to swap, scale or simplify any step.', tilt: 'rotate-3' },
  { icon: Bookmark, tone: 'bg-mint', title: 'Save it', text: 'Every recipe lands in your cookbook automatically.', tilt: '-rotate-1' },
];

const ALSO_INSIDE = [
  { icon: ShieldCheck, tone: 'bg-mint', title: 'Secure login', text: 'Your account and recipes sit behind JWT authentication.' },
  { icon: SunMoon, tone: 'bg-butter', title: 'Light & dark', text: 'Pick the theme that suits your kitchen in Settings.' },
  { icon: BellRing, tone: 'bg-blush', title: 'Smart alerts', text: 'Choose whether Pantry Pal can nudge you.' },
  { icon: Smartphone, tone: 'bg-pistachio', title: 'Any screen', text: 'Phone on the counter or laptop on the table.' },
];

const REVIEWS = [
  { tone: 'bg-butter', tilt: '-rotate-2' },
  { tone: 'bg-mint', tilt: 'rotate-[1.5deg]' },
  { tone: 'bg-blush', tilt: '-rotate-1' },
];

const CHIP_TILTS = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', 'rotate-0'];

function SectionHeader({ icon, tone, label, dark = false, children }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <SectionLabel icon={icon} tone={tone}>{label}</SectionLabel>
      <h2 className={`headline mt-6 text-[clamp(40px,6vw,80px)] ${dark ? 'text-cream' : 'text-ink'}`}>{children}</h2>
    </div>
  );
}

function FeatureTile({ tone, span, dark = false, title, text, children }) {
  return (
    <article
      className={`flex flex-col rounded-[32px] border-2 border-ink p-7 shadow-hard ${tone} ${span} ${
        dark ? 'text-cream' : 'text-ink'
      }`}
    >
      <h3 className="font-display text-[28px] font-black leading-tight tracking-headline">{title}</h3>
      <p className={`mt-2 max-w-md ${dark ? 'text-cream/85' : 'text-muted'}`}>{text}</p>
      <div className="mt-6 flex-1">{children}</div>
    </article>
  );
}

/* ─── Hero collage (illustrative, hidden from screen readers) ─────────────── */
function HeroCollage() {
  return (
    <div className="relative isolate mx-auto mt-[110px] max-w-[1180px] pb-20">
      <p className="sr-only">
        Preview of the app: a pantry with 28 items, items expiring soon, a Gemini recipe suggestion and the Ask the chef chat.
      </p>
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 h-[min(96vw,660px)] w-[min(96vw,660px)] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-pistachio"
      />
      <div aria-hidden="true" className="grid items-start gap-10 text-left lg:grid-cols-3">
        {/* Left */}
        <div className="hidden flex-col items-start gap-8 pt-14 lg:flex">
          <div className="w-full max-w-[340px] -rotate-[5deg] rounded-[30px] border-2 border-ink bg-blush p-6 shadow-hard-lg">
            <p className="mono-label">Your pantry</p>
            <p className="mt-1 font-display text-4xl font-black tracking-headline">28 items</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                { icon: Carrot, tone: 'bg-mint', name: 'Vegetables', n: 9 },
                { icon: Cherry, tone: 'bg-paper', name: 'Fruits', n: 7 },
                { icon: Milk, tone: 'bg-butter', name: 'Dairy', n: 5 },
                { icon: Leaf, tone: 'bg-pistachio', name: 'Spices', n: 7 },
              ].map(({ icon, tone, name, n }) => (
                <div key={name} className="flex items-center gap-2 rounded-2xl border-2 border-ink bg-paper p-2">
                  <Sticker icon={icon} tone={tone} size="sm" />
                  <div className="min-w-0 leading-tight">
                    <p className="truncate text-[13px] font-semibold">{name}</p>
                    <p className="font-mono text-[11px] text-muted">{n} items</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="ml-6 flex rotate-2 items-center gap-3 rounded-full border-2 border-ink bg-ink py-2 pl-2 pr-5 text-cream shadow-hard">
            <Sticker icon={Mic} tone="bg-blush" size="sm" />
            <span className="text-sm font-medium">“eggs, spinach and feta”</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-saffron">Listening</span>
          </div>
        </div>

        {/* Center */}
        <div className="mx-auto flex w-full max-w-[380px] flex-col gap-5">
          <div className="rounded-[30px] border-2 border-ink bg-paper p-6 shadow-hard-lg">
            <div className="flex items-center justify-between">
              <p className="font-display text-2xl font-black tracking-headline">
                Expiring <Accent>soon</Accent>
              </p>
              <Sticker icon={Bell} tone="bg-blush" size="sm" />
            </div>
            <ul className="mt-4 space-y-3">
              {[
                { icon: Beef, tone: 'bg-blush', name: 'Beef steak', sub: 'Meats · 2 slices', days: 2 },
                { icon: Apple, tone: 'bg-pistachio', name: 'Avocado', sub: 'Fruits · 4 items', days: 5 },
                { icon: Milk, tone: 'bg-butter', name: 'Greek yogurt', sub: 'Dairy · 1 tub', days: 6 },
              ].map(({ icon, tone, name, sub, days }) => (
                <li key={name} className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border-2 border-ink bg-white p-3">
                  <Sticker icon={icon} tone={tone} size="sm" />
                  <div className="min-w-0 flex-1 basis-[6rem] leading-tight">
                    <p className="font-semibold">{name}</p>
                    <p className="text-xs text-muted">{sub}</p>
                  </div>
                  <ExpiryTag days={days} />
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[26px] border-2 border-ink bg-ink p-5 text-cream shadow-hard-saffron">
            <div className="flex items-center gap-2.5">
              <Sticker icon={Sparkles} tone="bg-saffron" size="xs" />
              <span className="mono-label text-saffron">Gemini suggests</span>
            </div>
            <p className="mt-3 font-display text-2xl font-black leading-tight tracking-headline">
              Steak tacos with avocado & <Accent className="text-saffron">yogurt crema</Accent>
            </p>
            <p className="mt-2 text-sm text-cream/80">Uses 3 expiring items · 25 min · Easy</p>
          </div>
        </div>

        {/* Right */}
        <div className="hidden flex-col items-center gap-10 lg:flex">
          <div className="relative h-40 w-40">
            <svg viewBox="0 0 200 200" className="h-full w-full animate-spin-slow">
              <defs>
                <path id="badge-ring" d="M100,100 m-70,0 a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0" />
              </defs>
              <circle cx="100" cy="100" r="97" className="fill-saffron stroke-ink" strokeWidth="3" />
              <text className="fill-ink font-mono" fontSize="19" fontWeight="500">
                <textPath href="#badge-ring" textLength="430" lengthAdjust="spacing">
                  WASTE LESS ✦ COOK MORE ✦
                </textPath>
              </text>
            </svg>
            <span className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-ink bg-cream">
              <Leaf strokeWidth={1.75} className="h-7 w-7" />
            </span>
          </div>
          <div className="w-full max-w-[320px] rotate-[4deg] rounded-[30px] border-2 border-ink bg-saffron p-5 shadow-hard-lg">
            <div className="flex items-center gap-2.5">
              <Sticker icon={ChefHat} tone="bg-paper" size="sm" />
              <p className="font-display text-2xl font-black tracking-headline">Ask the chef</p>
            </div>
            <div className="mt-4 space-y-2.5 text-sm">
              <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md border-2 border-ink bg-ink px-3.5 py-2 text-cream">
                Can I swap the yogurt?
              </p>
              <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-md border-2 border-ink bg-paper px-3.5 py-2">
                Sure. Sour cream or mashed avocado both work. Add a squeeze of lime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Landing({ onLogin, onSignup }) {
  // When arriving from another screen with a hash (e.g. footer link), scroll to it.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div className="min-h-screen bg-cream text-ink">
      {/* 1. Announcement marquee */}
      <div className="border-b-2 border-ink bg-saffron py-2.5">
        <p className="sr-only">{ANNOUNCEMENTS.join(', ')}</p>
        <Marquee speed="fast" gap={8} className="font-mono text-xs font-medium uppercase tracking-[0.14em]">
          {ANNOUNCEMENTS.map((text) => (
            <span key={text} aria-hidden="true" className="flex items-center gap-8 whitespace-nowrap">
              {text}
              <span>✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* 2. Navbar */}
      <header className={`sticky top-0 z-30 border-b-2 border-ink bg-cream ${SIDE_PAD}`}>
        <nav aria-label="Main" className={`${WRAP} flex h-[76px] items-center justify-between gap-4`}>
          <a href="#top" aria-label="Pantry Pal home" className="shrink-0 rounded-full">
            <Logo />
          </a>
          <ul className="hidden items-center gap-1 rounded-full border-2 border-ink bg-paper p-1 lg:flex">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors hover:bg-butter"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={onLogin}
              className="inline-flex min-h-[44px] items-center px-2 text-sm font-semibold underline-offset-4 hover:underline"
            >
              Log in
            </button>
            <Button variant="ink" size="sm" onClick={onSignup}>
              <span className="sm:hidden">Sign up</span>
              <span className="hidden sm:inline">Get started</span>
            </Button>
          </div>
        </nav>
      </header>

      <main id="top">
        {/* 3. Hero */}
        <section className={`overflow-hidden pt-16 text-center md:pt-24 ${SIDE_PAD}`}>
          <div className={WRAP}>
            <span className="inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-ink bg-butter px-4 py-1.5 shadow-sticker">
              <Sparkles strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
              <span className="mono-label">Your AI kitchen sidekick</span>
            </span>
            <h1 className="headline mx-auto mt-8 max-w-[13ch] text-[clamp(48px,9vw,128px)]">
              Cook with what you <Accent>already</Accent>{' '}
              <span className="inline-block -rotate-3 rounded-[0.18em] bg-ink px-[0.16em] pb-[0.04em] text-cream">have.</span>
            </h1>
            <p className="mx-auto mt-8 max-w-xl text-lg text-muted md:text-xl">
              Pantry Pal turns the ingredients you own into recipes with Google Gemini, flags what is about to expire,
              and keeps every shelf organised.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" onClick={onSignup}>
                Start cooking — free
                <ArrowRight strokeWidth={1.75} className="h-5 w-5" aria-hidden="true" />
              </Button>
              <Button as="a" href="#how" variant="secondary" size="lg">
                See how it works
              </Button>
            </div>
            <HeroCollage />
          </div>
        </section>

        {/* 4. Ingredient marquee */}
        <div className="overflow-hidden py-16" aria-hidden="true">
          <div className="-mx-[5%] -rotate-[1.5deg] border-y-2 border-ink bg-ink py-5 text-cream">
            <Marquee gap={10}>
              {MARQUEE_INGREDIENTS.map((word, i) => (
                <span key={word} className="flex items-center gap-10 whitespace-nowrap font-display text-[clamp(36px,5vw,64px)] leading-none">
                  <span className={i % 2 ? 'font-normal italic text-saffron' : 'font-black tracking-headline'}>{word}</span>
                  <span className="text-2xl text-saffron">✦</span>
                </span>
              ))}
            </Marquee>
          </div>
        </div>

        {/* 5. Features */}
        <section id="features" className={`scroll-mt-24 py-20 md:py-28 ${SIDE_PAD}`}>
          <div className={WRAP}>
            <SectionHeader icon={Leaf} tone="bg-pistachio" label="Features">
              Everything your kitchen <Accent>wished it had.</Accent>
            </SectionHeader>

            <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
              <FeatureTile
                tone="bg-pistachio"
                span="md:col-span-2 lg:col-span-4"
                title="AI recipes from your shelf"
                text="Add what you have, pick a diet, and Google Gemini writes a full recipe in seconds."
              >
                <div className="rounded-[24px] border-2 border-ink bg-paper p-4" aria-hidden="true">
                  <div className="flex flex-wrap gap-2">
                    {['eggs', 'spinach', 'feta'].map((ing) => (
                      <span key={ing} className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-saffron px-3 py-1 text-sm font-semibold">
                        {ing}
                        <X strokeWidth={1.75} className="h-3.5 w-3.5" />
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm">
                      <span className="font-semibold">Spinach & feta frittata</span>
                      <span className="text-muted"> · 20 min · Easy</span>
                    </p>
                    <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-tomato px-4 py-1.5 text-sm font-semibold text-white">
                      <Sparkles strokeWidth={1.75} className="h-4 w-4" />
                      Generate recipe
                    </span>
                  </div>
                </div>
              </FeatureTile>

              <FeatureTile
                tone="bg-blush"
                span="lg:col-span-2"
                title="Expiry tracking"
                text="See what needs using first, before it turns."
              >
                <p className="font-display text-6xl font-black leading-none tracking-headline">
                  2 days <Accent>left</Accent>
                </p>
                <p className="mt-3 flex items-center gap-2 text-sm font-medium">
                  <Clock strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" /> Beef steak · cook it tonight
                </p>
              </FeatureTile>

              <FeatureTile
                tone="bg-ink"
                dark
                span="lg:col-span-2"
                title="Ask the chef"
                text="Chat about any recipe: swaps, timings, scaling."
              >
                <div className="space-y-2.5 text-sm" aria-hidden="true">
                  <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md border-2 border-cream bg-saffron px-3.5 py-2 text-ink">
                    Make it dairy-free?
                  </p>
                  <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-md border-2 border-cream bg-paper px-3.5 py-2 text-ink">
                    Swap feta for olives and use olive oil.
                  </p>
                </div>
              </FeatureTile>

              <FeatureTile
                tone="bg-saffron"
                span="md:col-span-2 lg:col-span-4"
                title="Organised pantry"
                text="Seventeen shelves, from spices to seafood, with counts at a glance."
              >
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {Object.entries(CATEGORY_VISUALS).slice(0, 8).map(([id, v]) => (
                    <li key={id} className="flex items-center gap-2.5 rounded-2xl border-2 border-ink bg-paper p-2.5">
                      <Sticker icon={v.icon} tone={v.tone} size="sm" />
                      <span className="text-sm font-semibold leading-tight">{v.name}</span>
                    </li>
                  ))}
                </ul>
              </FeatureTile>

              <FeatureTile
                tone="bg-paper"
                span="lg:col-span-2"
                title="Your cookbook"
                text="Every recipe is saved. Filter by diet and level."
              >
                <div className="flex flex-wrap gap-2" aria-hidden="true">
                  <Chip tone="bg-pistachio">Veg</Chip>
                  <Chip tone="bg-white">Vegan</Chip>
                  <Chip tone="bg-saffron">Easy</Chip>
                  <Chip tone="bg-white">Hard</Chip>
                </div>
              </FeatureTile>

              <FeatureTile
                tone="bg-plum"
                dark
                span="lg:col-span-2"
                title="Voice input"
                text="Hands covered in flour? Just say your ingredients."
              >
                <div className="flex items-center gap-3" aria-hidden="true">
                  <Sticker icon={Mic} tone="bg-blush" size="lg" />
                  <span className="font-display text-xl italic">“two tomatoes and basil”</span>
                </div>
              </FeatureTile>

              <FeatureTile
                tone="bg-mint"
                span="md:col-span-2 lg:col-span-2"
                title="Diet preferences"
                text="Recipes that respect how you eat."
              >
                <div className="flex flex-wrap gap-2" aria-hidden="true">
                  {['Vegetarian', 'Vegan', 'Keto', 'Paleo', 'Any'].map((d) => (
                    <Chip key={d} tone="bg-paper">{d}</Chip>
                  ))}
                </div>
              </FeatureTile>
            </div>
          </div>
        </section>

        {/* 6. How it works */}
        <section
          id="how"
          className={`scroll-mt-24 border-y-2 border-ink bg-plum bg-dots-light bg-dots py-20 md:py-28 ${SIDE_PAD}`}
        >
          <div className={WRAP}>
            <SectionHeader icon={Watermelon} tone="bg-blush" label="How it works" dark>
              Five steps <Accent className="text-saffron">to dinner.</Accent>
            </SectionHeader>
            <ol className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {STEPS.map(({ icon, tone, title, text, tilt }, i) => (
                <li
                  key={title}
                  className={`rounded-[28px] border-2 border-ink bg-paper p-6 shadow-hard-lg ${tilt} ${
                    i === STEPS.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Sticker icon={icon} tone={tone} size="md" />
                    <span className="mono-label text-muted">Step {i + 1}</span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-black tracking-headline">{title}</h3>
                  <p className="mt-2 text-sm text-muted">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 7. Your pantry */}
        <section id="pantry" className={`scroll-mt-24 py-20 md:py-28 ${SIDE_PAD}`}>
          <div className={WRAP}>
            <SectionHeader icon={Jar} tone="bg-butter" label="Your pantry">
              17 shelves. <Accent>Zero chaos.</Accent>
            </SectionHeader>
            <ul className="mx-auto mt-14 flex max-w-5xl flex-wrap justify-center gap-3.5">
              {Object.entries(CATEGORY_VISUALS).map(([id, v], i) => (
                <li key={id} className={CHIP_TILTS[i % CHIP_TILTS.length]}>
                  <Chip className="py-1.5 pl-1.5 pr-4 text-base shadow-sticker">
                    <Sticker icon={v.icon} tone={v.tone} size="sm" />
                    {v.name}
                  </Chip>
                </li>
              ))}
              <li className="rotate-1">
                <span className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-ink bg-transparent py-1.5 pl-1.5 pr-4 text-base font-semibold">
                  <Sticker icon={Plus} tone="bg-cream" size="sm" />
                  Your own
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* 8. Also inside */}
        <section id="about" className={`scroll-mt-24 pb-20 md:pb-28 ${SIDE_PAD}`}>
          <div className={WRAP}>
            <h2 className="headline text-center text-[clamp(32px,4vw,52px)]">
              Also <Accent>inside.</Accent>
            </h2>
            <ul className="mx-auto mt-10 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ALSO_INSIDE.map(({ icon, tone, title, text }) => (
                <li key={title} className="rounded-[24px] border-2 border-ink bg-paper p-6 text-center shadow-hard">
                  <Sticker icon={icon} tone={tone} size="md" className="mx-auto" />
                  <h3 className="mt-4 font-display text-xl font-black tracking-headline">{title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 9. Reviews (placeholders until real reviews exist) */}
        <section id="reviews" className={`scroll-mt-24 border-t-2 border-ink py-20 md:py-28 ${SIDE_PAD}`}>
          <div className={WRAP}>
            <SectionHeader icon={MessageSquareQuote} tone="bg-blush" label="Reviews">
              Loved by <Accent>home cooks.</Accent>
            </SectionHeader>
            <ul className="mt-16 grid gap-8 md:grid-cols-3">
              {REVIEWS.map(({ tone, tilt }, i) => (
                <li key={i} className={`flex flex-col rounded-[30px] border-2 border-ink p-7 shadow-hard-lg ${tone} ${tilt}`}>
                  <div className="flex gap-1" role="img" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} strokeWidth={1.75} className="h-5 w-5 fill-saffron text-ink" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-5 flex-1 font-display text-2xl leading-snug">[User quote]</blockquote>
                  <div className="mt-6 flex items-center gap-3">
                    <Sticker icon={User} tone="bg-paper" size="md" />
                    <div className="leading-tight">
                      <p className="font-semibold">[Name]</p>
                      <p className="mono-label mt-1 text-muted">[Role · City]</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 10. CTA */}
        <section className={`border-t-2 border-ink bg-tomato py-24 text-center text-white md:py-32 ${SIDE_PAD}`}>
          <div className={WRAP}>
            <h2 className="headline text-[clamp(48px,8vw,112px)]">
              Stop feeding <Accent className="text-cream">the bin.</Accent>
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-lg">
              Make tonight’s dinner from what is already in your kitchen. Free to start.
            </p>
            <Button size="lg" onClick={onSignup} className="mt-10">
              Create free account
              <ArrowRight strokeWidth={1.75} className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </section>
      </main>

      {/* 11. Footer */}
      <SiteFooter variant="ink" onLogin={onLogin} onSignup={onSignup} />
    </div>
  );
}
