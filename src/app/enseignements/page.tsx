import Link from 'next/link';
import { ExternalLink } from '@/components/external-link';
import { Icon } from '@/components/icon';
import { InteriorPage } from '@/components/interior-page';
import { churchLinks, localChurchName } from '@/components/site/site-details';

const heading = {
  label: 'ÉCOUTER & APPROFONDIR',
  title: 'Enseignements',
  intro: 'Prédications, cultes et conférences bibliques.',
  photo: 'enseignement',
};

export const metadata = { title: heading.title };

export default function TeachingsPage() {
  return (
    <InteriorPage heading={heading}>
      <div className="agenda-grid">
        <section className="contact-option" aria-labelledby="church-teachings">
          <p className="eyebrow">{localChurchName.toUpperCase()}</p>
          <h2 id="church-teachings">Prédications et cultes</h2>
          <p>Écoutez les prédications ou regardez les cultes de l’église.</p>
          <ExternalLink href={churchLinks.teachings} className="button dark">Accéder aux audios et vidéos</ExternalLink>
        </section>
        <section className="contact-option" aria-labelledby="school-teachings">
          <p className="eyebrow">ÉCOLE DES LECTEURS DE LA BIBLE</p>
          <h2 id="school-teachings">Conférences bibliques</h2>
          <p>Avec l’Apôtre Paulin Mambwe.</p>
          <Link href="/conferences#replays" className="text-link">
            Voir les replays <Icon name="play" />
          </Link>
        </section>
      </div>
    </InteriorPage>
  );
}
