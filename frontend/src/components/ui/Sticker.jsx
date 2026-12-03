const SIZES = {
  xs: 'h-7 w-7',
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-14 w-14',
  xl: 'h-20 w-20',
};

const ICON_SIZES = {
  xs: 'h-3.5 w-3.5',
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-7 w-7',
  xl: 'h-9 w-9',
};

/**
 * A thin line icon inside a round pastel "sticker" with an ink outline and a small hard shadow.
 * Decorative by default; pass `label` to expose it to screen readers.
 */
export default function Sticker({ icon: Icon, tone = 'bg-mint', size = 'md', className = '', iconClassName = '', label }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 border-ink text-ink shadow-sticker ${tone} ${SIZES[size]} ${className}`}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <Icon strokeWidth={1.75} className={`${ICON_SIZES[size]} ${iconClassName}`} />
    </span>
  );
}
