import { useMemo, useRef, useState } from 'react';

const analysisCache = new Map();

function normalizeAnalysis(payload) {
  const source = payload?.analysis && typeof payload.analysis === 'object'
    ? payload.analysis
    : payload;

  if (!source || typeof source !== 'object') {
    return null;
  }

  const summary = typeof source.summary === 'string' ? source.summary.trim() : '';
  const diagnosis = typeof source.diagnosis === 'string' ? source.diagnosis.trim() : '';
  const risks = Array.isArray(source.risks)
    ? source.risks.map((item) => String(item).trim()).filter(Boolean)
    : [];
  const actions = Array.isArray(source.actions)
    ? source.actions.map((item) => String(item).trim()).filter(Boolean)
    : [];
  const cta = typeof source.cta === 'string' ? source.cta.trim() : '';

  if (!summary && !diagnosis && risks.length === 0 && actions.length === 0) {
    return null;
  }

  return { summary, diagnosis, risks, actions, cta };
}

export default function AIAnalysis({
  toolId,
  id,
  toolName,
  inputs = {},
  results = {},
  onScheduleClick,
  ctaHref = '#contacto',
}) {
  const resolvedToolId = useMemo(() => {
    const raw = toolId ?? id ?? toolName ?? '';
    return String(raw).trim();
  }, [toolId, id, toolName]);

  const resolvedToolName = useMemo(() => {
    const raw = toolName ?? toolId ?? id ?? 'Herramienta financiera';
    return String(raw).trim() || 'Herramienta financiera';
  }, [toolName, toolId, id]);

  const cacheKey = useMemo(() => {
    return JSON.stringify({
      toolId: resolvedToolId,
      inputs: inputs || {},
      results: results || {},
    });
  }, [resolvedToolId, inputs, results]);

  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [analysis, setAnalysis] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const abortRef = useRef(null);

  async function handleAnalyze() {
    if (!resolvedToolId) {
      setStatus('error');
      setErrorMessage('Falta el identificador de la herramienta (toolId).');
      return;
    }

    if (analysisCache.has(cacheKey)) {
      setAnalysis(analysisCache.get(cacheKey));
      setErrorMessage('');
      setStatus('success');
      return;
    }

    if (abortRef.current) {
      abortRef.current.abort();
    }

    const controller = new AbortController();
    abortRef.current = controller;

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          toolId: resolvedToolId,
          toolName: resolvedToolName,
          inputs: inputs || {},
          results: results || {},
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data?.error || 'Análisis IA no disponible. Revisa los resultados manualmente.'
        );
      }

      const normalized = normalizeAnalysis(data);
      if (!normalized) {
        throw new Error('La respuesta de IA no tiene el formato esperado.');
      }

      analysisCache.set(cacheKey, normalized);
      setAnalysis(normalized);
      setStatus('success');
    } catch (err) {
      if (err?.name === 'AbortError') return;
      setStatus('error');
      setErrorMessage(
        err?.message || 'Análisis IA no disponible. Revisa los resultados manualmente.'
      );
    }
  }

  return (
    <div className="mt-4 rounded-xl border border-slate-700/70 bg-slate-900/70 p-4 text-left">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-semibold text-white">Análisis con IA</h4>
          <p className="text-xs text-slate-400">
            Lectura ejecutiva de márgenes, liquidez y próximos pasos para PYMES.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAnalyze}
          disabled={status === 'loading'}
          className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'loading'
            ? 'Analizando...'
            : status === 'success'
              ? 'Actualizar análisis'
              : 'Analizar con IA'}
        </button>
      </div>

      {status === 'error' && (
        <div className="mt-3 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-200">
          <p>{errorMessage || 'Análisis IA no disponible. Revisa los resultados manualmente.'}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleAnalyze}
              className="rounded-md border border-amber-300/40 px-3 py-1.5 text-xs font-medium text-amber-100 hover:bg-amber-400/10"
            >
              Reintentar
            </button>
            {onScheduleClick ? (
              <button
                type="button"
                onClick={onScheduleClick}
                className="rounded-md bg-slate-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
              >
                Agendar diagnóstico
              </button>
            ) : (
              <a
                href={ctaHref}
                className="rounded-md bg-slate-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
              >
                Agendar diagnóstico
              </a>
            )}
          </div>
        </div>
      )}

      {status === 'success' && analysis && (
        <div className="mt-4 space-y-3 text-sm text-slate-200">
          {analysis.summary && (
            <p className="font-medium text-white">{analysis.summary}</p>
          )}

          {analysis.diagnosis && (
            <p className="text-slate-300">{analysis.diagnosis}</p>
          )}

          {analysis.risks.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-amber-300">
                Riesgos clave
              </p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-slate-300">
                {analysis.risks.map((risk, idx) => (
                  <li key={idx}>{risk}</li>
                ))}
              </ul>
            </div>
          )}

          {analysis.actions.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-300">
                Acciones recomendadas
              </p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-slate-300">
                {analysis.actions.map((action, idx) => (
                  <li key={idx}>{action}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-3">
            <span className="text-xs text-slate-400">
              {analysis.cta || '¿Quieres validar estos números en tu operación?'}
            </span>
            {onScheduleClick ? (
              <button
                type="button"
                onClick={onScheduleClick}
                className="rounded-md bg-sky-600/90 px-3 py-1.5 text-xs font-medium text-white hover:bg-sky-500"
              >
                Agendar diagnóstico
              </button>
            ) : (
              <a
                href={ctaHref}
                className="rounded-md bg-sky-600/90 px-3 py-1.5 text-xs font-medium text-white hover:bg-sky-500"
              >
                Agendar diagnóstico
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
