export function ToolInput({
  id,
  label,
  value,
  onChange,
  placeholder = '',
  suffix,
  min = 0,
  max,
  step = 'any',
  optional = false,
  error = '',
  helperText = '',
}) {
  const hasError = Boolean(error);

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="text-sm font-medium text-slate-900 dark:text-slate-100"
        >
          {label}
        </label>
        {optional && (
          <span className="text-xs text-slate-500 dark:text-slate-400">Opcional</span>
        )}
      </div>

      <div
        className={`flex items-center overflow-hidden rounded-lg border bg-white transition-colors dark:bg-slate-900 ${
          hasError
            ? 'border-red-500 focus-within:ring-2 focus-within:ring-red-500/30'
            : 'border-slate-300 focus-within:border-[#0F766E] focus-within:ring-2 focus-within:ring-[#0F766E]/25 dark:border-slate-700 dark:focus-within:border-teal-400 dark:focus-within:ring-teal-400/25'
        }`}
      >
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${id}-error` : helperText ? `${id}-help` : undefined}
          className="w-full bg-transparent px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
        />
        {suffix && (
          <span className="select-none border-l border-slate-200 bg-slate-50 px-3 py-2.5 font-mono text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {suffix}
          </span>
        )}
      </div>

      {hasError ? (
        <p id={`${id}-error`} className="text-xs font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : helperText ? (
        <p id={`${id}-help`} className="text-xs text-slate-500 dark:text-slate-400">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
