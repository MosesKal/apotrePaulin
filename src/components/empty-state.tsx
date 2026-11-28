import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon, type IconName } from './icon';

type EmptyStateProps = {
  icon: IconName;
  label: string;
  title: string;
  children: ReactNode;
  href: string;
  linkLabel: string;
};

export function EmptyState({ icon, label, title, children, href, linkLabel }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <span className="empty-symbol"><Icon name={icon} /></span>
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      <p>{children}</p>
      <Link href={href} className="button dark">
        {linkLabel} <Icon name="arrow-up-right" />
      </Link>
    </div>
  );
}
