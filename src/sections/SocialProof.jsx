import { GraduationCap } from 'lucide-react';
import { Container } from '../components/Container';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';
import { socialProofContent } from '../data/content';

export function SocialProof() {
  return (
    <section id="respaldo" className="border-b border-border bg-canvas py-16 sm:py-24">
      <Container>
        <SectionTitle
          eyebrow={socialProofContent.eyebrow}
          title={socialProofContent.title}
          subtitle={socialProofContent.subtitle}
        />

        {/* Métricas duras */}
        <div className="grid gap-6 md:grid-cols-3">
          {socialProofContent.metrics.map((metric) => (
            <Card key={metric.value + metric.label} className="text-center">
              <p className="font-display text-4xl font-extrabold text-brand-accent">
                {metric.value}
              </p>
              <p className="mt-2 text-sm text-text-secondary">{metric.label}</p>
            </Card>
          ))}
        </div>

        {/* Formación y credenciales */}
        <div className="mt-8 rounded-xl border border-border bg-surface p-6">
          <div className="flex items-center gap-2 text-brand-primary">
            <GraduationCap className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-text-main">
              Formación y credenciales
            </h3>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-text-secondary">
            {socialProofContent.credentials.map((cred) => (
              <li key={cred}>• {cred}</li>
            ))}
          </ul>
          <p className="mt-4 border-t border-border pt-3 text-xs text-text-secondary">
            {socialProofContent.referencesNote}
          </p>
        </div>
      </Container>
    </section>
  );
}
