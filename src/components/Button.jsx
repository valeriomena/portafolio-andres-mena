export function Button({
  children,
  variant = 'primary',
  href,
  external = false,
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2';

  const variants = {
    primary: 'bg-brand-accent text-white hover:bg-brand-accent-hover',
    secondary: 'border border-border bg-canvas text-text-main hover:bg-surface',
    ghost: 'text-brand-primary hover:bg-surface px-3 py-2',
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
