export function ToolResult({
  label,
  value,
  explanation,
  tone = 'teal', // 'teal' | 'default' | 'warn'
}) {
  const valueColor =
    tone === 'warn'
      ? 'text-amber-700 dark:text-amber-400'
      : tone === 'default'
        ? 'text-slate-900 dark:text-slate-100'
        : 'text-[#0F766E] dark:text-teal-400';

  return (
    <div
      aria-live="polite"
      className="rounded-xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-900/70"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className={`mt-1.5 font-display text-2xl font-bold tracking-tight sm:text-3xl ${valueColor}`}>
        {value}
      </p>
      {explanation && (
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {explanation}
        </p>
      )}
    </div>
  );
}
