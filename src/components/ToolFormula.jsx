import { useState } from 'react';
import { ChevronDown, Sigma } from 'lucide-react';

export function ToolFormula({ formula, notes = [] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/50">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition-colors hover:text-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:text-slate-300 dark:hover:text-teal-300"
      >
        <span className="inline-flex items-center gap-1.5">
          <Sigma className="h-3.5 w-3.5 text-[#0F766E] dark:text-teal-400" aria-hidden="true" />
          ¿Cómo se calcula?
        </span>
        <ChevronDown
          className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="space-y-2 border-t border-slate-200 px-3.5 py-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
          <p className="font-mono text-[11px] text-slate-800 dark:text-slate-200">{formula}</p>
          {notes.length > 0 && (
            <ul className="list-disc space-y-1 pl-4">
              {notes.map((note, i) => (
                <li key={i}>{note}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
