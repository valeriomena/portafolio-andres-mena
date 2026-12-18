import { Container } from '../components/Container';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';
import { Icon } from '../components/Icon';
import { Reveal } from '../components/Reveal';
import { problemsContent } from '../data/content';

export function Problems() {
  return (
    <section id="problemas" className="border-b border-border bg-surface/50 py-16 sm:py-24">
      <Container>
        <SectionTitle
          eyebrow={problemsContent.eyebrow}
          title={problemsContent.title}
          subtitle={problemsContent.subtitle}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {problemsContent.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <Card className="h-full bg-canvas transition-all duration-200 hover:border-teal-600/40 hover:shadow-sm dark:hover:border-teal-400/40">
                <div className="mb-4 inline-flex rounded-lg border border-border bg-surface p-2.5 text-brand-primary">
                  <Icon name={item.icon} />
                </div>
                <h3 className="font-display text-lg font-bold text-text-main">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>
                <p className="mt-4 border-t border-border pt-3 text-xs font-medium text-text-secondary">
                  {item.audience}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
