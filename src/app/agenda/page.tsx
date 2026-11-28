import Link from 'next/link';
import { Icon } from '@/components/icon';
import { InteriorPage } from '@/components/interior-page';

const heading = {
  label: 'AGENDA DU MINISTÈRE',
  title: 'Prochaines rencontres & archives.',
  intro: 'Retrouvez ici les interventions annoncées et, au fil du temps, la mémoire des rencontres passées.',
  photo: 'culte',
};

export const metadata = { title: heading.title };

export default function AgendaPage() {
  return (
    <InteriorPage heading={heading}>
      <div className="agenda-grid">
        <section className="contact-option" aria-labelledby="agenda-upcoming">
          <p className="eyebrow">À VENIR</p>
          <h2 id="agenda-upcoming">Prochaines interventions</h2>
          <p>Aucune date n’est annoncée sur ce site pour le moment. Les conférences, séminaires et interventions confirmés seront présentés ici avec leurs informations pratiques.</p>
        </section>
        <section className="contact-option" aria-labelledby="agenda-archive">
          <p className="eyebrow">ARCHIVES</p>
          <h2 id="agenda-archive">Les rencontres passées</h2>
          <p>Les événements passés seront conservés ici avec, lorsqu’ils seront disponibles, leurs enseignements et leurs médias.</p>
          <Link href="/conferences" className="text-link">
            Voir les conférences <Icon name="arrow-up-right" />
          </Link>
        </section>
      </div>
    </InteriorPage>
  );
}
