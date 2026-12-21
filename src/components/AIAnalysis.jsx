import { useMemo, useRef, useState } from 'react';
import { AlertTriangle, Loader2, RefreshCw, Sparkles, ArrowUpRight } from 'lucide-react';

export function AIAnalysis({
  tool,
  inputs = {},
  outputs = {},
  disabled = false,
  ctaHref = '#contacto',
  ctaLabel = 'Agendar diagnóstico',
  onCtaClick,
}) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const cacheRef = useRef(new Map());

  const cacheKey = useMemo(
    () => JSON.stringify({ tool, inputs, outputs }),
    [tool, inputs, outputs]
  );

  async function runAnalysis() {
    if (disabled || status === 'loading') return;

    if (cacheRef.current.has(cacheKey)) {
      setResult(cacheRef.current.get(cacheKey));
      setErrorMsg('');
      setStatus('success');
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tool, inputs, outputs }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data || !data.resumen) {
        const msg =
          data?.fallback ||
          data?.error ||
          'Análisis IA no disponible. Revisa los resultados manualmente.';
        setErrorMsg(msg);
        setStatus('error');
        return;
      }

      const normalized = {
        resumen: data.resumen,
        recomendaciones: Array.isArray(data.recomendaciones) ? data.recomendaciones : [],
        alerta: data.alerta || null,
      };

      cacheRef.current.set(cacheKey, normalized);
      setResult(normalized);
      setStatus('success');
    } catch {
      setErrorMsg('Análisis IA no disponible. Revisa los resultados manualmente.');
      setStatus('error');
    }
  }

  return (
    <div
      aria-live="polite"
      className="rounded-xl border border-teal-200 bg-teal-50 p-4 text-slate-900 dark:border-teal-800/70 dark:bg-teal-900/20 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sparkles aria-hidden="true" className="h-4 w-4 text-[#0F766E] dark:text-teal-400"/>
          <span className="text-xs font-semibold uppercase tracking-wide">
            Análisis con IA
          </span>
        </div>

        <button
          type="button"
          onClick={runAnalysis}
          disabled={disabled || status === 'loading'}
          title={disabled ? 'Completa los campos obligatorios para analizar' : 'Analizar con IA'}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F766E] px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {status === 'loading' ? (
            <>
              <Loader2 aria-hidden="true" className="h-3.5 w-3.5 animate-spin"/>
              <span>Analizando...</span>
            </>
          ) : (
            <span>Analizar con IA</span>
          )}
        </button>
      </div>

      {status === 'idle' && (
        <p className="mt-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
          {disabled
            ? 'Completa los datos obligatorios de la calculadora para habilitar el análisis.'
            : 'Genera una lectura ejecutiva de tus números y 2-3 acciones concretas sin exponer tu API key.'}
        </p>
      )}

      {status === 'error' && (
        <div className="mt-3 space-y-2.5">
          <p className="text-xs font-medium text-amber-900 dark:text-amber-200">{errorMsg}</p>
          <button
            type="button"
            onClick={runAnalysis}
            className="inline-flex items-center gap-1.5 rounded-lg border border-teal-700/30 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-900 transition-colors hover:bg-white dark:border-teal-500/40 dark:bg-slate-900/70 dark:text-slate-100"
          >
            <RefreshCw aria-hidden="true" className="h-3.5 w-3.5"/>
            <span>Reintentar</span>
          </button>
        </div>
      )}

      {status === 'success' && result && (
        <div className="mt-3 space-y-3 text-xs leading-relaxed">
          {result.alerta && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 p-2.5 text-amber-950 dark:border-amber-700/70 dark:bg-amber-950/50 dark:text-amber-200"
            >
              <AlertTriangle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0"/>
              <span>{result.alerta}</span>
            </div>
          )}

          <p className="font-medium text-slate-900 dark:text-slate-100">{result.resumen}</p>

          {result.recomendaciones.length > 0 && (
            <ul className="list-disc space-y-1 pl-4 text-slate-800 dark:text-slate-200">
              {result.recomendaciones.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="mt-3 border-t border-teal-200/80 pt-2.5 dark:border-teal-800/60">
        <a
          href={ctaHref}
          onClick={onCtaClick}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] dark:text-sky-400"
        >
          <span>{ctaLabel}</span>
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5"/>
        </a>
      </div>
    </div>
  );
}
