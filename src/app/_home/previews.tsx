import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from '@/components/icon';
import { ConferenceLiveLink } from '@/features/conferences/conference-live-link';
import { conferenceReplays } from '@/features/conferences/program';

type PreviewProps = {
  topic: 'teaching' | 'conference';
  label: string;
  title: ReactNode;
  action: ReactNode;
  children: ReactNode;
};

function Preview({ topic, label, title, action, children }: PreviewProps) {
  const titleId = `${topic}-preview-title`;

  return (
    <section className={`section wrap ${topic}-preview`} aria-labelledby={titleId}>
      <div>
        <p className="eyebrow"><span className="accent-line" /> {label}</p>
        <h2 id={titleId}>{title}</h2>
        <p>{children}</p>
      </div>
      {action}
    </section>
  );
}

export function TeachingPreview() {
  return (
    <Preview
      topic="teaching"
      label="ENSEIGNEMENTS"
      title={<>La Parole à <em>approfondir.</em></>}
      action={
        <Link className="text-link" href="/enseignements">
          Explorer les enseignements <Icon name="arrow-up-right" />
        </Link>
      }
    >
      Retrouver les enseignements en audio et en vidéo et poursuivre la lecture des Écritures.
    </Preview>
  );
}

export function ConferencePreview() {
  return (
    <Preview
      topic="conference"
      label="CONFÉRENCES DE L’ÉCOLE"
      title={<>Suivre les directs <em>et les replays.</em></>}
      action={<ConferenceLiveLink />}
    >
      Retrouvez notamment « {conferenceReplays[0].title} » en replay avec l’Apôtre Paulin Mambwe.
    </Preview>
  );
}
