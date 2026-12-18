import { Loader2 } from 'lucide-react';

export function Button({
  children,
  variant = 'primary',
  href,
  external = false,
  loading = false,
  disabled = false,
  className = '',
  ...props
}) {
  const isDisabled = disabled || loading;

  const base =
    'group inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold ' +
    'transition-all duration-200 ease-out ' +
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ' +
    'dark:focus-visible:ring-teal-400 motion-reduce:transform-none motion-reduce:transition-none';

  const variants = {
    primary:
      'bg-brand-accent text-white hover:-translate-y-0.5 hover:bg-brand-accent-hover hover:shadow-md active:translate-y-0 active:scale-[0.98]',
    secondary:
      'border border-border bg-canvas text-text-main hover:-translate-y-0.5 hover:border-teal-600/40 hover:bg-surface hover:shadow-sm active:translate-y-0 active:scale-[0.98] dark:hover:border-teal-400/40',
    ghost:
      'text-brand-primary hover:bg-surface px-3 py-2 active:scale-[0.98]',
  };

  const disabledClasses = isDisabled
    ? 'pointer-events-none cursor-not-allowed opacity-60 hover:translate-y-0 hover:shadow-none'
    : '';

  const classes = `${base} ${variants[variant] ?? variants.primary} ${disabledClasses} ${className}`;

  const content = (
    <>
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      <span className="inline-flex items-center gap-2 [&>svg]:transition-transform [&>svg]:duration-200 group-hover:[&>svg]:translate-x-0.5 motion-reduce:[&>svg]:transform-none">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        aria-disabled={isDisabled || undefined}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" disabled={isDisabled} className={classes} {...props}>
      {content}
    </button>
  );
}
