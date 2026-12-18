import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';

export default function LogicModal({ caseItem, onClose }) {
  const diagrams = caseItem?.diagrams ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setImageError(false);
  }, [caseItem]);

  useEffect(() => {
    setImageError(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!caseItem || diagrams.length === 0) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % diagrams.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + diagrams.length) % diagrams.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [caseItem, diagrams.length, onClose]);

  if (!caseItem || diagrams.length === 0) return null;

  const currentDiagram = diagrams[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + diagrams.length) % diagrams.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % diagrams.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Diagramas técnicos de ${caseItem.title}`}
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border bg-canvas shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
              Lógica y arquitectura
            </p>
            <h3 className="font-display text-xl font-bold text-text-main">
              {caseItem.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar modal de diagramas"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-text-secondary transition-colors hover:text-text-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:focus-visible:ring-teal-400"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          className="flex flex-wrap gap-2 border-b border-border bg-surface px-6 py-3"
          role="tablist"
          aria-label="Seleccionar diagrama técnico"
        >
          {diagrams.map((diagram, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={`${diagram.src}-${index}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={
                  isActive
                    ? 'rounded-lg border border-brand-accent bg-brand-accent px-3.5 py-1.5 text-sm font-medium text-white shadow-sm transition-all duration-200'
                    : 'rounded-lg border border-border bg-canvas px-3.5 py-1.5 text-sm font-medium text-text-secondary transition-all duration-200 hover:border-teal-600/40 hover:text-text-main dark:hover:border-teal-400/40'
                }
              >
                {diagram.tab}
              </button>
            );
          })}
        </div>

        <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto bg-surface px-6 py-6">
          {imageError ? (
            <div className="flex min-h-[240px] w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-canvas p-6 text-center">
              <AlertCircle className="h-6 w-6 text-amber-500" aria-hidden="true" />
              <p className="text-sm font-medium text-text-main">
                No se pudo cargar el diagrama
              </p>
              <p className="font-mono text-xs text-text-secondary">{currentDiagram.src}</p>
            </div>
          ) : (
            /* En dark, diagramas sobre fondo claro para legibilidad de trazos/etiquetas SVG */
            <img
              key={currentDiagram.src}
              src={currentDiagram.src}
              alt={currentDiagram.alt}
              onError={() => setImageError(true)}
              className="max-h-[55vh] min-h-[240px] w-full rounded-xl border border-border bg-white/95 object-contain p-3 shadow-sm dark:bg-slate-100"
            />
          )}
        </div>

        <div className="flex flex-col gap-4 border-t border-border bg-canvas px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm leading-relaxed text-text-secondary">
              {currentDiagram.description}
            </p>
            <p className="text-xs font-medium text-text-secondary">
              {activeIndex + 1} / {diagrams.length}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              disabled={diagrams.length <= 1}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-sm font-medium text-text-main transition-all duration-200 hover:border-teal-600/40 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 dark:hover:border-teal-400/40"
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={diagrams.length <= 1}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-sm font-medium text-text-main transition-all duration-200 hover:border-teal-600/40 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 dark:hover:border-teal-400/40"
            >
              Siguiente
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
