import { RotateCcw } from 'lucide-react';
import { ToolFormula } from './ToolFormula';
import { AIAnalysis } from './AIAnalysis';

export function ToolCard({
  title,
  description,
  formula,
  formulaNotes,
  onReset,
  children,
  results,
  alertBanner,
  analysisText,
  ctaHref,
  ctaLabel,
  onCtaClick,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div className="max-w-2xl">
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 sm:text-2xl">
            {title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {description}
          </p>
        </div>

        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Restablecer
          </button>
        )}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">{children}</div>

        <div className="flex flex-col justify-between gap-5 lg:col-span-6">
          <div className="space-y-4">
            {alertBanner}
            <div className="grid gap-3.5 sm:grid-cols-2">{results}</div>
          </div>

          <div className="space-y-3">
            {formula && <ToolFormula formula={formula} notes={formulaNotes} />}
            <AIAnalysis
              analysisText={analysisText}
              ctaHref={ctaHref}
              ctaLabel={ctaLabel}
              onCtaClick={onCtaClick}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
