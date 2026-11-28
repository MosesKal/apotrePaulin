import Link from 'next/link';
import { ExternalLink } from '@/components/external-link';
import { Icon } from '@/components/icon';
import { InteriorPage } from '@/components/interior-page';
import { schoolYouTube } from '@/features/conferences/program';

const heading = {
  label: 'ÉCOLE DES LECTEURS DE LA BIBLE',
  title: 'École des Lecteurs de la Bible',
  intro: 'Lire toute la Bible et mettre la Parole en pratique.',
  photo: 'lecture',
};

export const metadata = {
  title: heading.title,
  description: 'Découvrez l’École des Lecteurs de la Bible et ses conférences avec l’Apôtre Paulin Mambwe.',
};

export default function BibleSchoolPage() {
  return (
    <InteriorPage heading={heading}>
      <div className="content-grid">
        <div className="school-art">
          <span>ÉCOLE DES LECTEURS DE LA BIBLE</span>
          <p>La Bible.<br />Toute<br /><em>la Bible.</em></p>
          <span>CONNAÎTRE DIEU · VIVRE SA PAROLE</span>
        </div>
        <div className="prose">
          <h2>Une lecture qui transforme la vie.</h2>
          <p>L’Apôtre Paulin Mambwe, docteur de l’École, intervient lors des conférences.</p>
          <div className="link-group">
            <Link href="/conferences" className="button dark">
              Voir les conférences <Icon name="play" />
            </Link>
            <ExternalLink href={schoolYouTube} className="text-link">Suivre l’École sur YouTube</ExternalLink>
          </div>
          <details className="faq" open>
            <summary>
              À qui s’adresse l’École ?
              <Icon name="chevron-down" />
            </summary>
            <p>Aux enfants de Dieu qui souhaitent approfondir leur connaissance des Écritures et lire la Bible régulièrement.</p>
          </details>
          <details className="faq">
            <summary>
              Quelle est sa mission ?
              <Icon name="chevron-down" />
            </summary>
            <p>Encourager la lecture intégrale de la Bible et aider chacun à mettre la Parole en pratique.</p>
          </details>
          <details className="faq">
            <summary>
              Comment participer ?
              <Icon name="chevron-down" />
            </summary>
            <p>L’agenda indique les dates et les lieux des rencontres.</p>
            <Link href="/agenda" className="text-link">
              Consulter l’agenda <Icon name="arrow-right" />
            </Link>
          </details>
        </div>
      </div>
    </InteriorPage>
  );
}
