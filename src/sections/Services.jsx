import { ArrowRight, Check } from 'lucide-react';
import { Container } from '../components/Container';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { Reveal } from '../components/Reveal';
import { servicesContent } from '../data/content';

export function Services() {
  return (
    <section id="servicios" className="border-b border-border bg-canvas py-16 sm:py-24">
      <Container>
        <SectionTitle
          eyebrow={servicesContent.eyebrow}
          title={servicesContent.title}
          subtitle={servicesContent.subtitle}
        />
        <div className="grid gap-6 md:grid-cols-2">
          {servicesContent.items.map((service, index) => (
            <Reveal key={service.id} delay={index * 80}>
              <Card className="flex h-full flex-col justify-between transition-all duration-200 hover:border-teal-600/40 hover:shadow-sm dark:hover:border-teal-400/40">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <div className="inline-flex rounded-lg border border-border bg-canvas p-2.5 text-brand-primary">
                      <Icon name={service.icon} />
                    </div>
                    <Badge variant="neutral" className="font-mono">
                      {service.lane}
                    </Badge>
                  </div>
                  <h3 className="font-display text-xl font-bold text-text-main">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-border pt-4">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-text-main">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6">
                  <Button href={service.href} variant="ghost" className="-ml-3">
                    {service.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
