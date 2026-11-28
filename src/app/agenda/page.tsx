import Link from 'next/link';
import { ExternalLink } from '@/components/external-link';
import { Icon } from '@/components/icon';
import { InteriorPage } from '@/components/interior-page';
import { churchLinks, localChurchName } from '@/components/site/site-details';
import { featuredConference } from '@/features/conferences/program';

const heading = {
  label: 'AGENDA DU MINISTÈRE',
  title: 'Agenda du ministère',
  intro: `Retrouvez les conférences de l’École des Lecteurs de la Bible et le calendrier de l’${localChurchName}.`,
  photo: 'culte',
};

export const metadata = { title: heading.title };

export default function AgendaPage() {
  return (
    <InteriorPage heading={heading}>
      <div className="agenda-grid">
        <section className="contact-option" aria-labelledby="agenda-school">
          <p className="eyebrow">ÉCOLE DES LECTEURS DE LA BIBLE</p>
          <h2 id="agenda-school">{featuredConference.edition}</h2>
          <p>
            <strong>{featuredConference.title}</strong><br />
            {featuredConference.dates} · {featuredConference.time}<br />
            {featuredConference.venue}
          </p>
          <Link href="/conferences#diffusion" className="text-link">
            Accéder à la diffusion <Icon name="play" />
          </Link>
        </section>
        <section className="contact-option" aria-labelledby="agenda-church">
          <p className="eyebrow">{localChurchName.toUpperCase()}</p>
          <h2 id="agenda-church">Événements de l’église</h2>
          <p>Conférences, cultes spéciaux et autres rencontres à Lubumbashi.</p>
          <ExternalLink href={churchLinks.events} className="text-link">Voir le calendrier</ExternalLink>
        </section>
      </div>
    </InteriorPage>
  );
}
