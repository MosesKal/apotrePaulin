import { EmptyState } from '@/components/empty-state';
import { InteriorPage } from '@/components/interior-page';

const heading = {
  label: 'ÉCOUTER & APPROFONDIR',
  title: 'Grandir dans la connaissance.',
  intro: 'Un espace pour retrouver les enseignements de l’Apôtre Paulin Mambwe et approfondir la lecture des Saintes Écritures.',
  photo: 'enseignement',
};

export const metadata = { title: heading.title };

export default function TeachingsPage() {
  return (
    <InteriorPage heading={heading}>
      <EmptyState
        icon="play"
        label="UN ESPACE EN PRÉPARATION"
        title="Les enseignements arrivent prochainement."
        href="/ecole-des-lecteurs"
        linkLabel="Découvrir l’École biblique"
      >
        Les premiers enseignements seront ajoutés ici avec leurs vidéos, leurs références bibliques et les séries auxquelles ils appartiennent.
      </EmptyState>
    </InteriorPage>
  );
}
