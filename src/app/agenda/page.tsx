import Link from 'next/link';
import { ExternalLink } from '@/components/external-link';
import { Icon } from '@/components/icon';
import { InteriorPage } from '@/components/interior-page';
import { churchLinks } from '@/components/site/site-details';
import { featuredConference } from '@/features/conferences/program';

const heading = {
  label: 'AGENDA DU MINISTÈRE',
  title: 'Les rencontres du ministère.',
  intro: 'Retrouvez les conférences de l’École des Lecteurs de la Bible et le calendrier du Camp de Jésus-Christ Bel-Air Fizi.',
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
            Accéder à la diffusion et aux replays <Icon name="play" />
          </Link>
        </section>
        <section className="contact-option" aria-labelledby="agenda-church">
          <p className="eyebrow">CAMP DE JÉSUS-CHRIST BEL-AIR FIZI</p>
          <h2 id="agenda-church">Les événements de l’église</h2>
          <p>Consultez le calendrier officiel de la paroisse pour les conférences, les cultes spéciaux et les autres rencontres à Lubumbashi.</p>
          <ExternalLink href={churchLinks.events} className="text-link">Ouvrir le calendrier de l’église</ExternalLink>
        </section>
      </div>
    </InteriorPage>
  );
}
