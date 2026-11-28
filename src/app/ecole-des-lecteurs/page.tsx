import Link from 'next/link';
import { ExternalLink } from '@/components/external-link';
import { Icon } from '@/components/icon';
import { InteriorPage } from '@/components/interior-page';
import { schoolYouTube } from '@/features/conferences/program';

const heading = {
  label: 'ÉCOLE DES LECTEURS DE LA BIBLE',
  title: 'Lire. Comprendre. Vivre.',
  intro: 'L’École des Lecteurs de la Bible encourage une lecture régulière et complète des Écritures. Retrouvez ses conférences avec l’Apôtre Paulin Mambwe.',
  photo: 'lecture',
};

export const metadata = { title: 'École des Lecteurs de la Bible', description: heading.intro };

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
          <p>Avec l’Apôtre Paulin Mambwe, docteur de l’École, les conférences bibliques aident les participants à approfondir leur lecture des Écritures et à mettre la Parole en pratique.</p>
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
            <p>Aux enfants de Dieu qui souhaitent approfondir leur connaissance des Saintes Écritures et développer une lecture régulière de la Bible.</p>
          </details>
          <details className="faq">
            <summary>
              Quelle est sa mission ?
              <Icon name="chevron-down" />
            </summary>
            <p>Encourager la lecture de toute la Bible et accompagner une foi vécue au quotidien, fondée sur la connaissance de Dieu.</p>
          </details>
          <details className="faq">
            <summary>
              Comment participer ?
              <Icon name="chevron-down" />
            </summary>
            <p>Consultez l’agenda pour connaître les dates et le lieu des rencontres. Sur YouTube, abonnez-vous à la chaîne de l’École pour recevoir les annonces de directs.</p>
            <Link href="/agenda" className="text-link">
              Consulter l’agenda <Icon name="arrow-right" />
            </Link>
          </details>
        </div>
      </div>
    </InteriorPage>
  );
}
