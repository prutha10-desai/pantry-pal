const SHADOWS = {
  none: '',
  hard: 'shadow-hard',
  'hard-lg': 'shadow-hard-lg',
  'hard-xl': 'shadow-hard-xl',
  saffron: 'shadow-hard-saffron',
  'saffron-lg': 'shadow-hard-lg-saffron',
  blush: 'shadow-hard-blush',
};

/** Outlined card. `tone` is a background class, `shadow` picks a hard offset shadow. */
export default function Card({ as: Tag = 'div', tone = 'bg-paper', shadow = 'hard', className = '', ...props }) {
  return (
    <Tag
      className={`rounded-[28px] border-2 border-ink ${tone} ${SHADOWS[shadow] ?? ''} ${className}`}
      {...props}
    />
  );
}
