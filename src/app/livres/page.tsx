import { EmptyState } from '@/components/empty-state';
import { InteriorPage } from '@/components/interior-page';

const heading = {
  label: 'LIRE & MÉDITER',
  title: 'La transmission par l’écrit.',
  intro: 'Les ouvrages de Paulin Mambwe prolongent son ministère d’enseignement et invitent à une réflexion nourrie par les Écritures.',
  photo: 'lecture',
};

export const metadata = { title: heading.title };

export default function BooksPage() {
  return (
    <InteriorPage heading={heading}>
      <EmptyState
        icon="book"
        label="UN ESPACE EN PRÉPARATION"
        title="Le catalogue est en préparation."
        href="/contact"
        linkLabel="Se renseigner"
      >
        Retrouvez bientôt les titres, les présentations des ouvrages et les informations pour vous les procurer.
      </EmptyState>
    </InteriorPage>
  );
}
