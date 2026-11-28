'use client';

import Link from 'next/link';
import { Icon } from '@/components/icon';
import { useLiveConference } from './use-live-conference';

export function ConferenceLiveLink() {
  const liveVideo = useLiveConference();

  return (
    <Link className="text-link" href="/conferences#diffusion">
      <span aria-live="polite">{liveVideo ? 'Regarder le direct' : 'Accéder aux conférences'}</span>
      <Icon name={liveVideo ? 'play' : 'arrow-up-right'} />
    </Link>
  );
}
