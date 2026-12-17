export function Badge({ children, variant = 'neutral', className = '' }) {
  const variants = {
    neutral: 'bg-surface text-text-secondary border-border',
    primary: 'bg-blue-50 text-brand-primary border-blue-200',
    accent: 'bg-teal-50 text-brand-accent border-teal-200',
  };

  return (
    <span
      className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
