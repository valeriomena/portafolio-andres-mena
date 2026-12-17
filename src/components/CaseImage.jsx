import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

/**
 * Muestra la imagen con lazy loading; si el asset aún no existe en public/images/,
 * renderiza un placeholder limpio con la descripción pendiente.
 */
export function CaseImage({ src = '', alt = 'Imagen de caso de estudio', className = '' }) {
  const [hasError, setHasError] = useState(!src);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-canvas px-4 py-10 text-center text-text-secondary ${className}`}
      >
        <ImageIcon className="mb-2 h-6 w-6 opacity-60" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-xs font-medium">Imagen pendiente: {alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={`w-full rounded-lg border border-border object-cover ${className}`}
    />
  );
}
