import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Container } from '../components/Container';
import { Button } from '../components/Button';
import { navLinks, siteConfig } from '../data/content';

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-canvas/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#inicio"
          className="font-display text-lg font-bold tracking-tight text-text-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded"
        >
          {siteConfig.brandName}
        </a>

        {/* Navegación Desktop */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-secondary transition-colors hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded"
            >
              {link.label}
            </a>
          ))}
          <Button href={siteConfig.calLink} external>
            Agendar diagnóstico
          </Button>
        </nav>

        {/* Botón Menú Móvil */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          className="inline-flex items-center justify-center rounded-lg border border-border p-2 text-text-main md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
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
                className="py-1.5 text-sm font-medium text-text-secondary hover:text-brand-primary"
              >
                {link.label}
              </a>
            ))}
            <Button
              href={siteConfig.calLink}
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
