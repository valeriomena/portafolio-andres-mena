import { useState } from 'react';
import { Calendar, Send } from 'lucide-react';
import { Container } from '../components/Container';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { contactContent, siteConfig } from '../data/content';

export function ContactCTA() {
  const [status, setStatus] = useState('idle');

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('submitting');
    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch(siteConfig.formspreeEndpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contacto" className="bg-surface/50 py-16 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionTitle
              eyebrow={contactContent.eyebrow}
              title={contactContent.title}
              subtitle={contactContent.subtitle}
            />
            <Button href={siteConfig.calLink} external>
              <Calendar className="h-4 w-4" aria-hidden="true" />
              {contactContent.primaryCTA}
            </Button>
            <p className="mt-4 text-xs text-text-secondary">{contactContent.helperText}</p>
          </div>

          <Card className="bg-canvas">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-text-main">
                  Nombre
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Tu nombre"
                  className="w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-text-main focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-text-main">
                  Correo electrónico
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="nombre@empresa.com"
                  className="w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-text-main focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
                />
              </div>

              <div>
                <label htmlFor="projectType" className="mb-1.5 block text-sm font-medium text-text-main">
                  Tipo de negocio o proyecto
                </label>
                <input
                  id="projectType"
                  name="projectType"
                  type="text"
                  required
                  placeholder="Ej. PYME comercial, startup, tablero BI, app web..."
                  className="w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-text-main focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-text-main">
                  Resumen breve (3–5 líneas)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Qué problema quieres resolver o qué datos/procesos buscas ordenar..."
                  className="w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-text-main focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
                />
              </div>

              <Button type="submit" disabled={status === 'submitting'} className="w-full">
                <Send className="h-4 w-4" aria-hidden="true" />
                {status === 'submitting' ? 'Enviando...' : 'Enviar mensaje'}
              </Button>

              {status === 'success' && (
                <p className="text-sm font-medium text-brand-accent">
                  Mensaje enviado. Te responderé pronto.
                </p>
              )}
              {status === 'error' && (
                <p className="text-sm text-red-700">
                  No se pudo enviar. Escríbeme a {siteConfig.email} o agenda directo en Cal.com.
                </p>
              )}
            </form>
          </Card>
        </div>
      </Container>
    </section>
  );
}
