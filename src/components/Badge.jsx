export function Badge({ children, variant = 'neutral', onClick, className = '' }) {
  const variants = {
    neutral: 'bg-surface text-text-secondary border-border',
    primary:
      'bg-blue-50 text-brand-primary border-blue-200 dark:bg-blue-950/60 dark:border-blue-800/70',
    accent:
      'bg-teal-50 text-brand-accent border-teal-200 dark:bg-teal-950/60 dark:border-teal-800/70',
  };

  const classes = [
    'inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors duration-200',
    variants[variant] ?? variants.neutral,
    onClick
      ? 'cursor-pointer hover:border-teal-600/50 hover:text-text-main dark:hover:border-teal-400/50'
      : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={classes}>
        {children}
      </button>
    );
  }

  return <span className={classes}>{children}</span>;
}
