import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from '@/components/icon';

type PreviewProps = {
  topic: 'teaching' | 'agenda';
  label: string;
  title: ReactNode;
  href: string;
  linkLabel: string;
  children: ReactNode;
};

function Preview({ topic, label, title, href, linkLabel, children }: PreviewProps) {
  const titleId = `${topic}-preview-title`;

  return (
    <section className={`section wrap ${topic}-preview`} aria-labelledby={titleId}>
      <div>
        <p className="eyebrow"><span className="accent-line" /> {label}</p>
        <h2 id={titleId}>{title}</h2>
        <p>{children}</p>
      </div>
      <Link className="text-link" href={href}>
        {linkLabel} <Icon name="arrow-up-right" />
      </Link>
    </section>
  );
}

export function TeachingPreview() {
  return (
    <Preview
      topic="teaching"
      label="ENSEIGNEMENTS"
      title={<>La Parole à <em>approfondir.</em></>}
      href="/enseignements"
      linkLabel="Explorer les enseignements"
    >
      Les enseignements seront réunis ici dès que leurs vidéos, références bibliques et informations de publication seront validées.
    </Preview>
  );
}

export function AgendaPreview() {
  return (
    <Preview
      topic="agenda"
      label="AGENDA DU MINISTÈRE"
      title={<>Se retrouver <em>autour de la Parole.</em></>}
      href="/agenda"
      linkLabel="Consulter l’agenda"
    >
      Les prochaines rencontres confirmées seront annoncées dans l’agenda, avec leurs dates, lieux et informations pratiques.
    </Preview>
  );
}
