import Link from 'next/link'
import { CATEGORIES } from '@/data/pantry'
import { CountUp, Logo } from '@/components/ui'

const tickerCopy = 'EXPIRY ALERTS • ASK THE CHEF CHAT • VOICE INPUT • AI RECIPES BY GOOGLE GEMINI • 17 PANTRY CATEGORIES • '
const shelfTags = CATEGORIES.map((category) => category.name)

const featureCards = [
  { title: 'AI recipes from your shelf', body: 'Tick what you have, pick a diet and get a recipe in seconds.', color: 'bg-leaf text-creamtext', icon: '🥗', chips: ['eggs', 'spinach', 'feta'] },
  { title: 'Expiry tracking', body: 'See what to cook first before it goes to waste.', color: 'bg-tomato text-creamtext', icon: '⏳', chips: [] },
  { title: 'Ask the chef', body: 'Chat about swaps, timings and scaling.', color: 'bg-deep text-creamtext', icon: '💬', chips: [] },
  { title: 'Organised pantry', body: 'Seventeen shelves, from spices to seafood.', color: 'bg-butter text-deep', icon: '🧺', chips: ['Spices', 'Fruits', 'Dairy', 'Rice'] },
  { title: 'Voice input', body: 'Hands covered in flour? Just say your ingredients.', color: 'bg-crimson text-creamtext', icon: '🎙️', chips: [] },
  { title: 'Your cookbook', body: 'Every recipe is saved. Filter by diet and level.', color: 'bg-sunlit text-ink', icon: '📖', chips: ['Easy'] },
]

const steps = [
  ['Fill your pantry', 'Tick off what is on your shelves.', '🧺'],
  ['Pick your diet', 'Vegetarian, vegan, keto or anything goes.', '🥗'],
  ['Generate', 'Gemini writes a recipe around what you have.', '✨'],
  ['Chat & tweak', 'Ask the chef to swap, scale or simplify.', '💬'],
  ['Save it', 'Every recipe lands in your cookbook.', '🔖'],
]

const insideCards = [
  ['🔐', 'Secure login', 'JWT-protected account.'],
  ['🌗', 'Light & dark', 'Pick your kitchen theme.'],
  ['🔔', 'Smart alerts', 'See what needs using first.'],
  ['📱', 'Any screen', 'Phone or laptop.'],
]

function ActionLink({ href, children, secondary = false }: { href: string; children: React.ReactNode; secondary?: boolean }) {
  return (
    <Link
      href={href}
      className={`pill-button px-3 text-sm sm:px-5 ${secondary ? 'bg-card text-ink shadow-[inset_0_0_0_2px_var(--ink)]' : 'bg-tomato text-creamtext'}`}
    >
      {children}
    </Link>
  )
}

export default function LandingPage() {
  return (
    <main className="page-enter">
      <div className="ticker border-b-2 border-[var(--line)] bg-butter py-2 text-center text-sm font-extrabold text-deep">
        <div className="ticker-track">{tickerCopy.repeat(5)}</div>
      </div>

      <header className="sticky top-0 z-30 flex items-center justify-between gap-2 bg-cream/95 px-3 py-3 backdrop-blur sm:gap-5 sm:px-5 md:px-8">
        <Logo />
        <nav aria-label="Main navigation" className="hidden items-center gap-1 rounded-full border-2 border-[var(--line)] bg-card p-1 sm:flex">
          <a className="rounded-full px-3 py-2 text-sm font-bold hover:bg-butter hover:text-deep" href="#features">Features</a>
          <a className="rounded-full px-3 py-2 text-sm font-bold hover:bg-butter hover:text-deep" href="#how-it-works">How it works</a>
          <a className="rounded-full px-3 py-2 text-sm font-bold hover:bg-butter hover:text-deep" href="#pantry">Pantry</a>
          <a className="rounded-full px-3 py-2 text-sm font-bold hover:bg-butter hover:text-deep" href="#about">About</a>
        </nav>
        <div className="flex items-center gap-2">
          <ActionLink href="/login" secondary>Log in</ActionLink>
          <ActionLink href="/signup">Get started</ActionLink>
        </div>
      </header>

      <section className="page-width pb-12 pt-10 text-center md:pt-14">
        <span className="chip border-transparent bg-butter text-deep">✦ Your AI kitchen sidekick</span>
        <h1 className="mx-auto mt-5 max-w-4xl text-[clamp(2.75rem,7vw,5.25rem)]">
          Cook with what you <br className="hidden sm:block" />
          <span className="text-tomato">already</span>{' '}
          <span className="rounded-[20px] bg-leaf px-2 text-creamtext">have.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-[540px] text-lg leading-relaxed text-muted">
          Pantry Pal turns the ingredients you own into recipes with Google Gemini, flags what is about to expire, and keeps every shelf organised.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ActionLink href="/signup">Start cooking, free →</ActionLink>
          <ActionLink href="#how-it-works" secondary>See how it works</ActionLink>
        </div>

        <div className="relative mx-auto mt-12 grid max-w-3xl gap-4 text-left md:min-h-[490px] md:block">
          <div className="pointer-events-none absolute left-[18%] top-0 hidden h-[440px] w-[440px] rounded-full border-2 border-[var(--line)] bg-leaf md:block" />
          <span className="pointer-events-none absolute left-[22%] top-[-10px] hidden text-6xl md:block" style={{ animation: 'bob 3.4s ease-in-out infinite' }} aria-hidden="true">🍅</span>
          <span className="pointer-events-none absolute bottom-4 left-[12%] hidden text-6xl md:block" style={{ animation: 'bob 3.4s ease-in-out -1s infinite' }} aria-hidden="true">🥕</span>
          <span className="pointer-events-none absolute bottom-0 right-[12%] hidden text-6xl md:block" style={{ animation: 'bob 3.4s ease-in-out -2s infinite' }} aria-hidden="true">🥬</span>

          <article className="card-surface bg-butter p-5 text-deep md:absolute md:left-0 md:top-16 md:w-[230px]" style={{ animation: 'float 6s ease-in-out infinite' }}>
            <span className="text-sm font-extrabold">Your pantry</span>
            <div className="my-1 font-heading text-5xl font-bold"><CountUp value={0} /> items</div>
            <div className="flex flex-wrap gap-2">
              {['🥬 Vegetables', '🍋 Fruits', '🥛 Dairy', '🌿 Spices'].map((item) => <span className="chip bg-sunlit text-deep" key={item}>{item}</span>)}
            </div>
          </article>

          <article className="card-surface bg-card p-5 md:absolute md:left-[34%] md:top-8 md:w-[280px]" style={{ animation: 'float 6s ease-in-out -1s infinite' }}>
            <h2 className="text-2xl">Expiring <span className="text-tomato">soon</span></h2>
            {[
              ['🥩 Beef steak', '2 days left', 'bg-tomato text-creamtext'],
              ['🥑 Avocado', '5 days left', 'bg-butter text-deep'],
              ['🥬 Spinach', '8 days left', 'bg-sunlit text-ink'],
            ].map(([name, days, tone]) => (
              <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border-2 border-[var(--line)] bg-cream px-2 py-2 text-sm font-bold" key={name}>
                {name}<span className={`chip border-transparent ${tone}`}>{days}</span>
              </div>
            ))}
          </article>

          <article className="card-surface bg-tomato p-5 text-creamtext md:absolute md:right-0 md:top-36 md:w-[245px]" style={{ animation: 'float 6s ease-in-out -2s infinite' }}>
            <h2 className="text-2xl">Ask the chef</h2>
            <p className="mt-3 rounded-2xl bg-deep p-3 text-sm text-creamtext">Can I swap the yogurt?</p>
            <p className="mt-2 rounded-2xl bg-card p-3 text-sm text-ink">Sure! Sour cream or mashed avocado both work. Add a squeeze of lime.</p>
          </article>

          <article className="card-surface bg-deep p-5 text-creamtext md:absolute md:bottom-4 md:left-[35%] md:w-[310px]" style={{ animation: 'float 6s ease-in-out -3s infinite' }}>
            <span className="text-sm font-extrabold text-butter">✦ Gemini suggests</span>
            <h2 className="mt-2 text-2xl">Steak tacos with avocado &amp; yogurt crema</h2>
            <span className="mt-3 block text-sm font-extrabold">Uses 3 expiring items · 25 min · Easy</span>
          </article>

          <div className="absolute right-0 top-0 hidden h-24 w-24 place-items-center rounded-full bg-ochre p-3 text-center text-sm font-extrabold text-creamtext md:grid" style={{ animation: 'spin 14s linear infinite' }}>
            Cook more • Waste less
          </div>
        </div>
      </section>

      <div className="ticker mx-auto my-6 bg-crimson py-3 text-4xl font-bold text-butter">
        <div className="ticker-track">Spinach ✦ lemons ✦ Chickpeas ✦ ginger ✦ Avocado ✦ feta ✦ Spinach ✦ lemons ✦ Chickpeas ✦ ginger ✦ Avocado ✦ feta ✦ </div>
      </div>

      <section id="features" className="page-width scroll-mt-24 py-14 text-center">
        <span className="chip bg-butter text-deep">Features</span>
        <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.25rem)]">Everything your <span className="text-tomato">kitchen</span> wished it had.</h2>
        <div className="mt-8 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
          {featureCards.map((feature) => (
            <article key={feature.title} className={`card-surface min-h-52 p-5 transition-transform hover:-translate-y-1 ${feature.color}`}>
              <div className="mb-4 grid h-10 w-10 place-items-center rounded-full border-2 border-current bg-card/20 text-xl" aria-hidden="true">{feature.icon}</div>
              <h3 className="text-2xl">{feature.title}</h3>
              <p className="mt-2 leading-relaxed opacity-90">{feature.body}</p>
              {feature.chips.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{feature.chips.map((chip) => <span className="chip bg-card text-ink" key={chip}>{chip}</span>)}</div>}
            </article>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-20 bg-crimson py-14 text-creamtext" style={{ backgroundImage: 'radial-gradient(#fffdf840 1.5px, transparent 1.5px)', backgroundSize: '22px 22px' }}>
        <div className="page-width text-center">
          <span className="chip bg-butter text-deep">How it works</span>
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.25rem)]">Five steps <span className="text-butter">to dinner.</span></h2>
          <div className="mt-8 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-5">
            {steps.map(([title, body, icon], index) => (
              <article key={title} className="card-surface bg-card p-4 text-ink">
                <span className="float-right text-xs font-extrabold text-ochre">STEP {index + 1}</span>
                <span className="mt-5 grid h-10 w-10 place-items-center rounded-full border-2 border-[var(--line)] bg-butter text-xl" aria-hidden="true">{icon}</span>
                <h3 className="mt-3 text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pantry" className="page-width scroll-mt-24 py-14 text-center">
        <span className="chip bg-butter text-deep">Your pantry</span>
        <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.25rem)]">17 shelves. <span className="text-tomato">Zero chaos.</span></h2>
        <div className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2">
          {shelfTags.map((tag) => <span className="chip px-3 py-2 text-sm" key={tag}>{tag}</span>)}
        </div>
        <h2 className="mt-14 text-[clamp(2rem,4.5vw,3.25rem)]">Also <span className="text-tomato">inside.</span></h2>
        <div className="mt-7 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {insideCards.map(([icon, title, body]) => (
            <article className="card-surface p-5" key={title}>
              <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-[var(--line)] bg-butter text-xl" aria-hidden="true">{icon}</span>
              <h3 className="mt-4 text-xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-width py-8 text-center">
        <span className="chip bg-butter text-deep">Reviews</span>
        <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.25rem)]">Loved by <span className="text-tomato">home cooks.</span></h2>
        <div className="mt-7 grid gap-4 text-left md:grid-cols-3">
          {['bg-butter text-deep', 'bg-leaf text-creamtext', 'bg-sunlit text-ink'].map((tone, index) => (
            <article className={`card-surface p-5 ${tone}`} key={index}>
              <div className="text-xl" aria-label="5 out of 5 stars">★★★★★</div>
              <h3 className="mt-3 text-xl">[User quote]</h3>
              <span className="mt-3 block text-sm font-extrabold">[Name] · [Role · City]</span>
            </article>
          ))}
        </div>
      </section>

      <footer id="about" className="mt-14 border-t-[14px] border-tomato bg-deep px-5 py-12 text-creamtext">
        <div className="page-width">
          <Logo footer />
          <p className="mt-4 max-w-xl text-xl font-bold">Cook with what you already have, and waste a little less every week.</p>
          <div className="mt-8 flex flex-wrap gap-x-16 gap-y-6">
            <div>
              <h2 className="text-sm font-extrabold text-butter">Product</h2>
              <a className="mt-2 block py-1 opacity-90 hover:underline" href="#features">Features</a>
              <a className="block py-1 opacity-90 hover:underline" href="#how-it-works">How it works</a>
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-butter">Account</h2>
              <Link className="mt-2 block py-1 opacity-90 hover:underline" href="/login">Log in</Link>
              <Link className="block py-1 opacity-90 hover:underline" href="/signup">Create free account</Link>
            </div>
          </div>
          <div className="mt-8 text-[clamp(3.75rem,16vw,12.5rem)] leading-none text-butter" style={{ fontFamily: 'var(--font-fraunces), Georgia, serif' }}>
            Pantry <i className="text-creamtext">Pal</i>
          </div>
        </div>
      </footer>
    </main>
  )
}
