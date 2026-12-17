import { ArrowRight } from 'lucide-react';
import { Container } from '../components/Container';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { heroContent } from '../data/content';

export function Hero() {
  return (
    <section id="inicio" className="border-b border-border bg-canvas py-16 sm:py-24">
      <Container>
        <div className="max-w-3xl">
          <Badge variant="primary" className="mb-6 font-mono">
            {heroContent.eyebrow}
          </Badge>
          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-text-main sm:text-5xl">
            {heroContent.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-text-secondary">
            {heroContent.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={heroContent.primaryCTA.href}>
              {heroContent.primaryCTA.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href={heroContent.secondaryCTA.href} variant="secondary">
              {heroContent.secondaryCTA.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
