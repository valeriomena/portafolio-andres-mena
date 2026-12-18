import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Container } from '../components/Container';
import { Button } from '../components/Button';
import { ThemeToggle } from '../components/ThemeToggle';
import { navLinks, siteConfig } from '../data/content';

const WHATSAPP_PHONE = (siteConfig?.whatsapp || '573000000000').replace(/\D/g, '');
const DIAGNOSTIC_WHATSAPP_MESSAGE =
  'Hola Andrés, vi tu portafolio y quiero agendar un diagnóstico rápido para mi negocio.';

function buildDiagnosticWhatsAppUrl() {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(DIAGNOSTIC_WHATSAPP_MESSAGE)}`;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const whatsappDiagnosticUrl = buildDiagnosticWhatsAppUrl();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-canvas/95 backdrop-blur transition-colors duration-200">
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#inicio"
          className="rounded font-display text-lg font-bold tracking-tight text-text-main transition-colors hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas dark:focus-visible:ring-sky-400"
        >
          {siteConfig.brandName}
        </a>

        {/* Navegación Desktop */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative rounded py-1 text-sm font-medium text-text-secondary transition-colors duration-200 hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas dark:focus-visible:ring-sky-400"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-brand-accent transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
              />
            </a>
          ))}
          <ThemeToggle />
          <Button href={whatsappDiagnosticUrl} external>
            Agendar diagnóstico
          </Button>
        </nav>

        {/* Controles Móvil: toggle visible también con menú colapsado */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex items-center justify-center rounded-lg border border-border bg-surface p-2 text-text-main transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-sky-400"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Menú Móvil desplegable */}
      {open && (
        <div className="border-t border-border bg-canvas px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Navegación móvil">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-brand-primary"
              >
                {link.label}
              </a>
            ))}
            <Button
              href={whatsappDiagnosticUrl}
              external
              className="mt-2 w-full"
              onClick={() => setOpen(false)}
            >
              Agendar diagnóstico
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
