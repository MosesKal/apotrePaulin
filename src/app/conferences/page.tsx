import Link from 'next/link';
import { Icon } from '@/components/icon';
import { InteriorPage } from '@/components/interior-page';
import { ConferenceBroadcast } from '@/features/conferences/conference-broadcast';
import { ConferenceReplays } from '@/features/conferences/replays';

const heading = {
  label: 'ÉCOLE DES LECTEURS DE LA BIBLE',
  title: 'Les conférences bibliques.',
  intro: 'Suivez les directs et retrouvez les replays des conférences de l’École des Lecteurs de la Bible avec l’Apôtre Paulin Mambwe.',
  photo: 'predication',
};

export const metadata = { title: 'Conférences bibliques en direct et en replay', description: heading.intro };

export default function ConferencesPage() {
  return (
    <InteriorPage heading={heading}>
      <ConferenceBroadcast />
      <ConferenceReplays />
      <Link href="/ecole-des-lecteurs" className="text-link conference-school-link">
        Découvrir l’École des Lecteurs de la Bible <Icon name="arrow-right" />
      </Link>
    </InteriorPage>
  );
}
