import { ExternalLink, Github, CheckCircle2 } from 'lucide-react';
import { Container } from '../components/Container';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { CaseImage } from '../components/CaseImage';
import { caseStudiesContent } from '../data/content';

export function CaseStudies() {
  return (
    <section id="casos" className="border-b border-border bg-canvas py-16 sm:py-24">
      <Container>
        <SectionTitle
          eyebrow={caseStudiesContent.eyebrow}
          title={caseStudiesContent.title}
          subtitle={caseStudiesContent.subtitle}
        />

        {/* 4 Casos Principales */}
        <div className="space-y-8">
          {caseStudiesContent.primaryCases.map((item) => (
            <Card key={item.id} className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {item.featured && <Badge variant="accent">Caso estrella</Badge>}
                  <Badge variant="primary" className="font-mono">
                    {item.lane}
                  </Badge>
                </div>
                <span className="text-xs font-medium text-text-secondary">{item.client}</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-text-main">{item.title}</h3>
              <p className="mt-2 max-w-3xl text-base leading-relaxed text-text-secondary">
                {item.summary}
              </p>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-text-main">
                    Problema de negocio
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {item.problem}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-text-main">
                    Solución aplicada
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {item.solution}
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-2 border-t border-border pt-5">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-sm text-text-main">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-lg border border-border bg-canvas p-4">
                <p className="text-sm text-text-main">
                  <span className="font-semibold text-brand-accent">Resultado: </span>
                  {item.result}
                </p>
              </div>

              {/* Placeholders de capturas / GIFs / diagramas */}
              {item.media.length > 0 && (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {item.media.map((img) => (
                    <CaseImage key={img.src} src={img.src} alt={img.alt} />
                  ))}
                </div>
              )}

              {/* Stack técnico */}
              <div className="mt-6 flex flex-wrap gap-2">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-border bg-canvas px-2 py-0.5 font-mono text-xs text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Enlaces externos (pestaña nueva, NO iframe) */}
              {(item.demoUrl || item.repoUrl) && (
                <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-5">
                  {item.demoUrl && (
                    <Button href={item.demoUrl} external>
                      Probar demo en vivo
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  )}
                  {item.repoUrl && (
                    <Button href={item.repoUrl} external variant="secondary">
                      <Github className="h-4 w-4" aria-hidden="true" />
                      Ver código
                    </Button>
                  )}
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* 2 Casos Secundarios */}
        <div className="mt-12">
          <h3 className="mb-4 font-display text-lg font-bold text-text-main">Más casos</h3>
          <div className="grid gap-6 md:grid-cols-2">
            {caseStudiesContent.secondaryCases.map((sec) => (
              <Card key={sec.id} className="bg-canvas">
                <Badge variant="neutral" className="mb-3 font-mono">
                  {sec.tag}
                </Badge>
                <h4 className="font-display text-base font-bold text-text-main">{sec.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                  {sec.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
