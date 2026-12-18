import { Container } from '../components/Container';
import { SectionTitle } from '../components/SectionTitle';
import { Reveal } from '../components/Reveal';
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
          {processContent.steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 80}>
              <div className="h-full rounded-xl border border-border bg-canvas p-6 shadow-xs transition-all duration-200 hover:border-teal-600/40 hover:shadow-sm dark:hover:border-teal-400/40">
                <span className="font-mono text-sm font-semibold text-brand-accent">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-text-main">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
