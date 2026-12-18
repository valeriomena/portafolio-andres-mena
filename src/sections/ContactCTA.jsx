import { useState } from 'react';
import { MessageCircle, Send, CheckCircle2, AlertCircle, ExternalLink } from 'lucide-react';
import { Container } from '../components/Container';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { contact, contactContent, siteConfig } from '../data/content';

const INITIAL_FORM = {
  name: '',
  email: '',
  projectType: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function resolveWhatsAppPhone() {
  const raw = contact?.whatsapp || siteConfig?.whatsapp || '573000000000';
  return String(raw).replace(/\D/g, '');
}

function buildWhatsAppUrl(phone, text) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text.trim())}`;
}

export function ContactCTA() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState('');

  const phone = resolveWhatsAppPhone();
  const diagnosticWhatsAppUrl = buildWhatsAppUrl(
    phone,
    'Hola Andrés, vi tu portafolio y quiero agendar un diagnóstico rápido para mi negocio.'
  );

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status === 'error') {
      setStatus('idle');
      setErrorMessage('');
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedProject = form.projectType.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedProject || !trimmedMessage) {
      setStatus('error');
      setErrorMessage('Completa todos los campos requeridos antes de continuar a WhatsApp.');
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setStatus('error');
      setErrorMessage('Ingresa un correo electrónico válido.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    const whatsappText = [
      'Hola Andrés, te escribo desde tu portafolio:',
      `• Nombre: ${trimmedName}`,
      `• Correo: ${trimmedEmail}`,
      `• Tipo de negocio o proyecto: ${trimmedProject}`,
      `• Resumen: ${trimmedMessage}`,
    ].join('\n');

    const waUrl = buildWhatsAppUrl(phone, whatsappText);
    setLastWhatsAppUrl(waUrl);

    const popup = window.open(waUrl, '_blank', 'noopener,noreferrer');
    if (!popup) {
      window.location.href = waUrl;
    }

    setStatus('success');
    setForm(INITIAL_FORM);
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

            <Button href={diagnosticWhatsAppUrl} external>
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {contactContent.primaryCTA}
            </Button>

            <p className="mt-4 text-xs text-text-secondary">{contactContent.helperText}</p>
          </div>

          <Card className="bg-canvas">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-text-main">
                  Nombre
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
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
                  value={form.email}
                  onChange={handleChange}
                  placeholder="nombre@empresa.com"
                  className="w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-text-main focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
                />
              </div>

              <div>
                <label
                  htmlFor="projectType"
                  className="mb-1.5 block text-sm font-medium text-text-main"
                >
                  Tipo de negocio o proyecto
                </label>
                <input
                  id="projectType"
                  name="projectType"
                  type="text"
                  required
                  value={form.projectType}
                  onChange={handleChange}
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
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Qué problema quieres resolver o qué datos/procesos buscas ordenar..."
                  className="w-full rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-text-main focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
                />
              </div>

              <Button type="submit" loading={status === 'submitting'} className="w-full">
                <Send className="h-4 w-4" aria-hidden="true" />
                {status === 'submitting' ? 'Abriendo WhatsApp...' : 'Enviar por WhatsApp'}
              </Button>

              {status === 'success' && (
                <div
                  role="status"
                  className="space-y-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm font-medium text-emerald-700 dark:text-emerald-300"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Listo: se preparó tu mensaje para WhatsApp.</span>
                  </div>
                  {lastWhatsAppUrl && (
                    <a
                      href={lastWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 pl-6 text-xs underline"
                    >
                      Abrir WhatsApp nuevamente
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-700 dark:text-red-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}
            </form>
          </Card>
        </div>
      </Container>
    </section>
  );
}
