import { Reveal } from './Reveal';

export function SectionTitle({ eyebrow, title, subtitle, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';

  return (
    <Reveal className={`mb-12 ${alignment}`}>
      {eyebrow && (
        <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-brand-primary">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight text-text-main sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-text-secondary sm:text-lg">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
