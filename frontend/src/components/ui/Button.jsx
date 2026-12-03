import { forwardRef } from 'react';

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink font-semibold min-h-[44px] ' +
  'transition-[transform,box-shadow,background-color] duration-150 select-none ' +
  'hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none ' +
  'disabled:cursor-not-allowed disabled:opacity-60 disabled:transform-none disabled:shadow-none';

const VARIANTS = {
  primary: 'bg-saffron text-ink shadow-hard',
  secondary: 'bg-white text-ink hover:bg-cream',
  danger: 'bg-tomato text-white shadow-hard',
  ink: 'bg-ink text-cream shadow-hard-saffron',
};

const SIZES = {
  sm: 'px-4 text-sm',
  md: 'px-6 text-[15px]',
  lg: 'px-7 min-h-[54px] text-base',
};

/**
 * Pill button. primary = saffron + hard shadow, secondary = white outline,
 * danger = tomato + white text, ink = dark with saffron shadow.
 * Pass `as="a"` to render a link with the same look.
 */
const Button = forwardRef(function Button(
  { as: Tag = 'button', variant = 'primary', size = 'md', className = '', type, ...props },
  ref
) {
  const typeProp = Tag === 'button' ? { type: type || 'button' } : {};
  return (
    <Tag
      ref={ref}
      {...typeProp}
      className={`${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    />
  );
});

export default Button;

/** Round 44px icon-only button. `label` becomes the aria-label. */
export const IconButton = forwardRef(function IconButton(
  { label, className = '', tone = 'bg-cream hover:bg-butter', type = 'button', children, ...props },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink text-ink transition-colors ${tone} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});
