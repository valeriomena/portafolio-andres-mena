import { Container } from '../components/Container';
import { siteConfig } from '../data/content';

export function Footer() {
  return (
    <footer className="border-t border-border bg-canvas py-10">
      <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-base font-bold text-text-main">
            {siteConfig.brandName}
          </p>
          <p className="text-xs text-text-secondary">
            {siteConfig.location} · {siteConfig.availability}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-text-secondary">
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-primary"
          >
            LinkedIn
          </a>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-primary"
          >
            GitHub
          </a>
          <a href={`mailto:${siteConfig.email}`} className="hover:text-brand-primary">
            {siteConfig.email}
          </a>
        </div>
      </Container>
    </footer>
  );
}
