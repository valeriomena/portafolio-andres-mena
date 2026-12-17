import { Container } from '../components/Container';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { resourcesContent } from '../data/content';

export function Resources() {
  return (
    <section id="recursos" className="border-b border-border bg-surface/50 py-16 sm:py-24">
      <Container>
        <SectionTitle
          eyebrow={resourcesContent.eyebrow}
          title={resourcesContent.title}
          subtitle={resourcesContent.subtitle}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {resourcesContent.items.map((item) => (
            <Card key={item.title} className="bg-canvas">
              <Badge variant="neutral" className="mb-3 font-mono">
                {item.tag}
              </Badge>
              <h3 className="font-display text-lg font-bold leading-snug text-text-main">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
