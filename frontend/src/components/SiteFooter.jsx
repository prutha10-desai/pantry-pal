import { Logo, Accent } from './ui';

const PRODUCT_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#how', label: 'How it works' },
  { href: '#pantry', label: 'Pantry' },
  { href: '#reviews', label: 'Reviews' },
];

/**
 * Marketing footer. `variant="ink"` (landing, signup) or `variant="tomato"` (login).
 * `onHome` is called before following a product anchor when the footer is shown
 * outside the landing page, so the landing page mounts and scrolls to the hash.
 */
export default function SiteFooter({ variant = 'ink', onLogin, onSignup, onHome }) {
  const isTomato = variant === 'tomato';
  const linkClass = 'inline-flex min-h-[44px] items-center font-medium underline-offset-4 hover:underline';

  return (
    <footer
      className={`overflow-hidden border-t-2 border-ink px-[clamp(24px,7vw,120px)] pb-8 pt-20 ${
        isTomato ? 'bg-tomato text-white' : 'bg-ink text-cream'
      }`}
    >
      <div className="mx-auto w-full max-w-[1320px]">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-6 max-w-md font-display text-2xl italic leading-snug md:text-3xl">
              Cook with what you already have, and waste a little less every week.
            </p>
          </div>

          <nav aria-label="Product">
            <p className={`mono-label mb-3 ${isTomato ? 'text-cream' : 'text-saffron'}`}>Product</p>
            <ul>
              {PRODUCT_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} onClick={onHome} className={linkClass}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Account">
            <p className={`mono-label mb-3 ${isTomato ? 'text-cream' : 'text-saffron'}`}>Account</p>
            <ul>
              <li>
                <button type="button" onClick={onLogin} className={linkClass}>
                  Log in
                </button>
              </li>
              <li>
                <button type="button" onClick={onSignup} className={linkClass}>
                  Create free account
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <p
          aria-hidden="true"
          className={`headline mt-16 whitespace-nowrap text-[clamp(64px,15vw,230px)] leading-[0.85] ${
            isTomato ? 'text-cream' : 'text-saffron'
          }`}
        >
          Pantry <Accent className={isTomato ? 'text-saffron' : 'text-pistachio'}>Pal</Accent>
        </p>

        <div
          className={`mono-label mt-10 flex flex-col gap-2 border-t-2 pt-6 sm:flex-row sm:justify-between ${
            isTomato ? 'border-white/30' : 'border-cream/20'
          }`}
        >
          <span>© 2026 Pantry Pal · v1.0.0</span>
          <span>Made for home cooks</span>
        </div>
      </div>
    </footer>
  );
}
