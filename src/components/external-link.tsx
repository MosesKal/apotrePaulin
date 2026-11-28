import type { ReactNode } from 'react';
import { Icon } from './icon';

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  'aria-label'?: string;
};

export function ExternalLink({ href, children, className, 'aria-label': label }: ExternalLinkProps) {
  return (
    <a href={href} className={className} aria-label={label} target="_blank" rel="noopener noreferrer">
      {children} <Icon name="arrow-up-right" />
    </a>
  );
}
