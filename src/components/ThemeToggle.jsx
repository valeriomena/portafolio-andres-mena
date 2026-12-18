import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();

  const ariaLabel = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={ariaLabel}
      aria-pressed={isDark}
      title={ariaLabel}
      className={[
        'inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-text-main',
        'transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-teal-600/50 hover:shadow-sm',
        'active:translate-y-0 active:scale-[0.98]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas dark:focus-visible:ring-teal-400',
        'motion-reduce:transform-none motion-reduce:transition-none',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span key={isDark ? 'sun' : 'moon'} className="animate-theme-spin motion-reduce:animate-none">
        {isDark ? (
          <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4 text-slate-700" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}
