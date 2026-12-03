/** Static outlined pill (tags, pantry categories, meta info). */
export function Chip({ as: Tag = 'span', tone = 'bg-paper', className = '', ...props }) {
  return (
    <Tag
      className={`inline-flex items-center gap-2 rounded-full border-2 border-ink px-3.5 py-1.5 text-sm font-semibold text-ink ${tone} ${className}`}
      {...props}
    />
  );
}

const PRESSED = {
  diet: 'bg-pistachio',
  level: 'bg-saffron',
};

/** Toggle pill for filters. Pressed state: pistachio for diet, saffron for level. */
export function FilterChip({ pressed, kind = 'diet', className = '', ...props }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-ink px-4 text-sm font-semibold text-ink transition-[transform,box-shadow,background-color] duration-150 ${
        pressed ? `${PRESSED[kind]} shadow-hard -translate-y-0.5` : 'bg-white hover:bg-cream'
      } ${className}`}
      {...props}
    />
  );
}
