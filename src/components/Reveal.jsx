import { useReveal } from '../hooks/useReveal';

export function Reveal({
  as: Component = 'div',
  delay = 0,
  className = '',
  children,
  ...rest
}) {
  const { ref, isVisible } = useReveal();

  return (
    <Component
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={[
        'transition-[opacity,transform] duration-500 ease-out motion-reduce:transform-none motion-reduce:transition-none',
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </Component>
  );
}
