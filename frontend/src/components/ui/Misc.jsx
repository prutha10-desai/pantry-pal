import { motion } from 'framer-motion';
import { Leaf, X } from 'lucide-react';
import Sticker from './Sticker';
import { IconButton } from './Button';

/** The one italic weight-400 accent word in a headline. */
export function Accent({ className = 'text-tomato', children }) {
  return <em className={`font-normal italic ${className}`}>{children}</em>;
}

/** Cream pill with an ink outline: small colored icon sticker + uppercase DM Mono word. */
export function SectionLabel({ icon, tone = 'bg-pistachio', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-cream py-1.5 pl-1.5 pr-4 text-ink ${className}`}
    >
      <Sticker icon={icon} tone={tone} size="xs" />
      <span className="mono-label">{children}</span>
    </span>
  );
}

/** Logo: ink circle with a saffron leaf + "Pantry Pal". */
export function Logo({ dark = false, subtitle, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 bg-ink text-saffron ${
          dark ? 'border-cream' : 'border-ink'
        }`}
        aria-hidden="true"
      >
        <Leaf strokeWidth={2} className="h-5 w-5" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-xl font-black tracking-headline ${dark ? 'text-cream' : 'text-ink'}`}>
          Pantry <Accent className={dark ? 'text-saffron' : 'text-tomato'}>Pal</Accent>
        </span>
        {subtitle && <span className="mt-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-saffron">{subtitle}</span>}
      </span>
    </span>
  );
}

const MARQUEE_GAPS = {
  6: ['gap-6', 'pr-6'],
  8: ['gap-8', 'pr-8'],
  10: ['gap-10', 'pr-10'],
};

/**
 * Infinite horizontal marquee. Content is rendered twice and shifted by -50%,
 * so the loop is seamless. Stops for prefers-reduced-motion (see index.css).
 */
export function Marquee({ className = '', speed = 'normal', gap = 8, children }) {
  const [gapClass, padClass] = MARQUEE_GAPS[gap] || MARQUEE_GAPS[8];
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className={`flex w-max ${speed === 'fast' ? 'animate-marquee-fast' : 'animate-marquee'}`}>
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
            className={`flex shrink-0 items-center ${gapClass} ${padClass}`}
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Floating panel: paper, 2px border, 26px radius, big hard shadow. */
export function Popover({ title, onClose, className = 'w-full sm:w-80', children, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      role="dialog"
      aria-label={title}
      className={`rounded-[26px] border-2 border-ink bg-paper text-ink shadow-hard-lg ${className}`}
      {...props}
    >
      {title && (
        <div className="flex items-center justify-between gap-3 border-b-2 border-ink py-2.5 pl-5 pr-2.5">
          <h3 className="font-display text-xl font-black tracking-headline">{title}</h3>
          {onClose && (
            <IconButton label={`Close ${title.toLowerCase()}`} onClick={onClose} tone="bg-paper hover:bg-cream">
              <X strokeWidth={1.75} className="h-4 w-4" />
            </IconButton>
          )}
        </div>
      )}
      {children}
    </motion.div>
  );
}

/** Error/notice banner. */
export function Notice({ tone = 'error', icon: Icon, className = '', children }) {
  const tones = {
    error: 'bg-blush text-ink',
    success: 'bg-mint text-ink',
  };
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-2.5 rounded-2xl border-2 border-ink px-4 py-3 text-sm font-medium ${tones[tone]} ${className}`}
    >
      {Icon && <Icon strokeWidth={1.75} className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
    </div>
  );
}
