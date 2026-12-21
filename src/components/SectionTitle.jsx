export function SectionTitle({ eyebrow, title, subtitle, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left';

  return (
    <div className={`mb-10 max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-text-main sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-text-secondary">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;
