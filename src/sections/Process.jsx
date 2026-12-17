import { Container } from '../components/Container';
import { SectionTitle } from '../components/SectionTitle';
import { processContent } from '../data/content';

export function Process() {
  return (
    <section id="proceso" className="border-b border-border bg-surface/50 py-16 sm:py-24">
      <Container>
        <SectionTitle
          eyebrow={processContent.eyebrow}
          title={processContent.title}
          subtitle={processContent.subtitle}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processContent.steps.map((step) => (
            <div key={step.number} className="rounded-xl border border-border bg-canvas p-6 shadow-xs">
              <span className="font-mono text-sm font-semibold text-brand-accent">
                {step.number}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-text-main">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
