import { forwardRef, useId } from 'react';
import { ChevronDown } from 'lucide-react';

const INPUT_BASE =
  'w-full min-h-[48px] border-2 border-ink bg-white px-4 text-[15px] text-ink placeholder:text-muted/70 ' +
  'transition-shadow focus:shadow-hard disabled:opacity-60';

function Label({ htmlFor, className = '', children }) {
  return (
    <label htmlFor={htmlFor} className={`mb-1.5 block text-sm font-semibold ${className}`}>
      {children}
    </label>
  );
}

/**
 * Labelled text input with a 2px ink border.
 * `trailing` renders inside the right edge (e.g. a show/hide password button).
 * `hideLabel` keeps the label for screen readers only.
 */
export const Input = forwardRef(function Input(
  { label, hideLabel = false, id, className = '', inputClassName = '', labelClassName = 'text-ink', pill = false, trailing, leading, ...props },
  ref
) {
  const autoId = useId();
  const inputId = id || autoId;
  return (
    <div className={className}>
      {label && (
        <Label htmlFor={inputId} className={`${labelClassName} ${hideLabel ? 'sr-only' : ''}`}>
          {label}
        </Label>
      )}
      <div className="relative">
        {leading && (
          <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-muted">{leading}</div>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`${INPUT_BASE} ${pill ? 'rounded-full' : 'rounded-2xl'} ${leading ? 'pl-11' : ''} ${trailing ? 'pr-14' : ''} ${inputClassName}`}
          {...props}
        />
        {trailing && <div className="absolute inset-y-0 right-1 flex items-center">{trailing}</div>}
      </div>
    </div>
  );
});

/** Labelled native select with a custom chevron. */
export const Select = forwardRef(function Select(
  { label, hideLabel = false, id, className = '', selectClassName = '', labelClassName = 'text-ink', pill = false, children, ...props },
  ref
) {
  const autoId = useId();
  const selectId = id || autoId;
  return (
    <div className={className}>
      {label && (
        <Label htmlFor={selectId} className={`${labelClassName} ${hideLabel ? 'sr-only' : ''}`}>
          {label}
        </Label>
      )}
      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          className={`${INPUT_BASE} cursor-pointer appearance-none pr-11 font-medium ${pill ? 'rounded-full' : 'rounded-2xl'} ${selectClassName}`}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          strokeWidth={1.75}
          className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink"
          aria-hidden="true"
        />
      </div>
    </div>
  );
});
