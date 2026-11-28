import Link from 'next/link';
import { ExternalLink } from '@/components/external-link';
import { Icon } from '@/components/icon';
import { InteriorPage } from '@/components/interior-page';
import { churchLinks } from '@/components/site/site-details';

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
      <div className="agenda-grid">
        <section className="contact-option" aria-labelledby="church-teachings">
          <p className="eyebrow">CAMP DE JÉSUS-CHRIST BEL-AIR FIZI</p>
          <h2 id="church-teachings">Enseignements de l’église</h2>
          <p>Retrouvez les prédications et les cultes de l’église en audio et en vidéo.</p>
          <ExternalLink href={churchLinks.teachings} className="button dark">Ouvrir la bibliothèque de l’église</ExternalLink>
        </section>
        <section className="contact-option" aria-labelledby="school-teachings">
          <p className="eyebrow">ÉCOLE DES LECTEURS DE LA BIBLE</p>
          <h2 id="school-teachings">Conférences bibliques</h2>
          <p>Approfondissez un thème avec l’Apôtre Paulin Mambwe et retrouvez les enregistrements des conférences.</p>
          <Link href="/conferences#replays" className="text-link">
            Voir les replays <Icon name="play" />
          </Link>
        </section>
      </div>
    </InteriorPage>
  );
}
