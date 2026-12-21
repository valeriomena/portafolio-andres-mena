import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { Badge } from './Badge';
import { siteConfig } from '../data/content';

const WHATSAPP_PHONE = (siteConfig?.whatsapp || '573000000000').replace(/\D/g, '');
const DIAGNOSTIC_WHATSAPP_MESSAGE =
  'Hola Andrés, vi tu portafolio y quiero agendar un diagnóstico rápido para mi negocio.';

function buildDiagnosticWhatsAppUrl() {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(DIAGNOSTIC_WHATSAPP_MESSAGE)}`;
}

export function ResourceModal({ resource, onClose }) {
  useEffect(() => {
    if (!resource) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [resource, onClose]);

  if (!resource) return null;

  const diagnosticWhatsAppUrl = buildDiagnosticWhatsAppUrl();
  const paragraphs = (resource.contenido || '')
    .split('\n\n')
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resource-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-border bg-canvas shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
          <div>
            <Badge variant="neutral" className="mb-2.5 font-mono">
              {resource.faseLabel || `Fase ${resource.fase}`}
            </Badge>
            <h3
              id="resource-modal-title"
              className="font-display text-xl font-bold leading-snug text-text-main"
            >
              {resource.titulo}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar guía"
            className="rounded-lg border border-border p-2 text-text-secondary transition-colors hover:bg-surface hover:text-text-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 overflow-y-auto px-6 py-5 text-sm leading-relaxed text-text-secondary">
          <p className="font-medium text-text-main">{resource.resumen}</p>

          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          {resource.impactoCapitalTrabajo && (
            <div className="rounded-lg border border-border bg-surface/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-text-main">
                Impacto en capital de trabajo
              </p>
              <p className="mt-1 text-sm text-text-secondary">
                {resource.impactoCapitalTrabajo}
              </p>
            </div>
          )}

          {resource.conexionSiguienteFase && (
            <div className="rounded-lg border border-border bg-surface/40 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-text-main">
                Siguiente paso recomendado
              </p>
              <p className="mt-1 text-sm text-text-secondary">
                {resource.conexionSiguienteFase}
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface/40 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface hover:text-text-main"
          >
            Cerrar
          </button>

          <a
            href={diagnosticWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>Agendar diagnóstico</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
