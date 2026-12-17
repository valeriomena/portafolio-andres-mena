import * as LucideIcons from 'lucide-react';

export function Icon({ name, className = 'h-5 w-5', strokeWidth = 1.75 }) {
  const LucideIcon = LucideIcons[name] || LucideIcons.Circle;
  return <LucideIcon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
