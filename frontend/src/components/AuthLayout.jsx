import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Logo } from './ui';
import SiteFooter from './SiteFooter';

/**
 * Shared shell for Login / Signup: dotted cream page, top row with logo and
 * "Back to home", a big outlined two-half card, and the marketing footer.
 */
export default function AuthLayout({ panel, panelTone, footerVariant, onBackHome, onLogin, onSignup, children }) {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <div className="flex-1 bg-dots bg-dots px-[clamp(16px,5vw,80px)] pb-20 pt-6">
        <div className="mx-auto flex w-full max-w-[1180px] items-center justify-between gap-4">
          <button type="button" onClick={onBackHome} aria-label="Pantry Pal home" className="rounded-full">
            <Logo />
          </button>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-ink bg-paper px-4 text-sm font-semibold transition-colors hover:bg-butter"
          >
            <ArrowLeft strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
            Back to home
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mx-auto mt-10 grid w-full max-w-[1180px] overflow-hidden rounded-[36px] border-2 border-ink bg-paper shadow-hard-lg md:mt-14 md:grid-cols-2 md:shadow-hard-auth"
        >
          <div className={`relative hidden overflow-hidden border-r-2 border-ink p-10 md:flex md:flex-col lg:p-14 ${panelTone}`}>
            {panel}
          </div>
          <div className="px-6 py-10 sm:px-10 lg:px-16 lg:py-14">{children}</div>
        </motion.div>
      </div>

      <SiteFooter variant={footerVariant} onHome={onBackHome} onLogin={onLogin} onSignup={onSignup} />
    </div>
  );
}

/** Monochrome brand marks for the (not yet wired) social buttons. */
export function GoogleMark() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

export function AppleMark() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

/** "OR" divider + outlined Google and Apple buttons. */
export function SocialButtons() {
  return (
    <>
      <div className="my-7 flex items-center gap-4" aria-hidden="true">
        <span className="h-0.5 flex-1 bg-ink" />
        <span className="mono-label">Or</span>
        <span className="h-0.5 flex-1 bg-ink" />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-ink bg-white px-4 font-semibold transition-colors hover:bg-cream"
        >
          <GoogleMark />
          Google
        </button>
        <button
          type="button"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-ink bg-white px-4 font-semibold transition-colors hover:bg-cream"
        >
          <AppleMark />
          Apple
        </button>
      </div>
    </>
  );
}

/** Round show/hide toggle that sits inside a password input. */
export function PasswordToggle({ shown, onToggle, icons: [Shown, Hidden] }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={shown ? 'Hide password' : 'Show password'}
      aria-pressed={shown}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-cream"
    >
      {shown ? <Hidden strokeWidth={1.75} className="h-5 w-5" /> : <Shown strokeWidth={1.75} className="h-5 w-5" />}
    </button>
  );
}
