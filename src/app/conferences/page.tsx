import { EmptyState } from '@/components/empty-state';
import { InteriorPage } from '@/components/interior-page';

const heading = {
  label: 'CONFÉRENCES & AGENDA',
  title: 'Se rassembler autour de la Parole.',
  intro: 'Des rencontres consacrées à l’enseignement biblique, à la connaissance de Dieu et à la croissance dans la foi.',
  photo: 'predication',
};

export const metadata = { title: heading.title };

export default function ConferencesPage() {
  return (
    <InteriorPage heading={heading}>
      <EmptyState
        icon="clock"
        label="LES PROCHAINS RENDEZ-VOUS"
        title="De nouvelles rencontres à venir."
        href="/contact"
        linkLabel="Se renseigner"
      >
        Aucune date n’est annoncée sur ce site pour le moment. Les prochaines conférences et leurs informations pratiques seront publiées ici.
      </EmptyState>
    </InteriorPage>
  );
}
