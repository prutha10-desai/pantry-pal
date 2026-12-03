import { Clock } from 'lucide-react';

/**
 * Days-left tag. 2 days or fewer: tomato with white text. 3–6 days: saffron. Otherwise: outlined "fresh".
 */
export default function ExpiryTag({ days, className = '' }) {
  let tone = 'bg-paper text-ink';
  let text = 'Fresh';
  if (days <= 2) {
    tone = 'bg-tomato text-white';
    text = `${days} ${days === 1 ? 'day' : 'days'} left`;
  } else if (days <= 6) {
    tone = 'bg-saffron text-ink';
    text = `${days} days left`;
  }
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] ${tone} ${className}`}
    >
      <Clock strokeWidth={1.75} className="h-3.5 w-3.5" aria-hidden="true" />
      {text}
    </span>
  );
}
