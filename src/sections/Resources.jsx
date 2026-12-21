import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '../components/Container';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { ResourceModal } from '../components/ResourceModal';
import { resources, resourcesContent } from '../data/content';

export function Resources() {
  const [selectedResource, setSelectedResource] = useState(null);

  const orderedResources = useMemo(
    () => [...resources].sort((a, b) => (a.fase ?? 0) - (b.fase ?? 0)),
    []
  );

  return (
    <section id="recursos" className="border-b border-border bg-surface/50 py-16 sm:py-24">
      <Container>
        <SectionTitle
          eyebrow={resourcesContent.eyebrow}
          title="Guías prácticas en 3 fases"
          subtitle={resourcesContent.subtitle}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {orderedResources.map((item) => (
            <Card
              key={item.id}
              onClick={() => setSelectedResource(item)}
              className="flex h-full cursor-pointer flex-col justify-between bg-canvas transition-colors hover:border-accent/60"
            >
              <div>
                <Badge variant="neutral" className="mb-3 font-mono">
                  {item.faseLabel || `Fase ${item.fase}`}
                </Badge>
                <h3 className="font-display text-lg font-bold leading-snug text-text-main">
                  {item.tituloCorto || item.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {item.resumen}
                </p>
              </div>

              <div className="mt-5 pt-2">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelectedResource(item);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>Leer guía</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </Container>

      <ResourceModal
        resource={selectedResource}
        onClose={() => setSelectedResource(null)}
      />
    </section>
  );
}
