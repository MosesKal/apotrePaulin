import Link from 'next/link';
import { Icon } from '@/components/icon';
import { InteriorPage } from '@/components/interior-page';

const heading = {
  label: 'ÉCOLE DES LECTEURS DE LA BIBLE',
  title: 'Lire. Comprendre. Vivre.',
  intro: 'Un cadre de formation spirituelle et biblique destiné aux enfants de Dieu.',
  photo: 'lecture',
};

export const metadata = { title: heading.title };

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
          <p>La mission de l’École des Lecteurs de la Bible est d’encourager une lecture complète, intense et régulière des Écritures afin de connaître Dieu, vivre Sa Parole et Le servir selon Sa volonté.</p>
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
            <p>Les modalités des prochaines activités seront communiquées ici. Vous pouvez consulter la page contact pour retrouver le point de contact actuellement disponible.</p>
            <Link href="/contact" className="text-link">
              Prendre contact <Icon name="arrow-right" />
            </Link>
          </details>
        </div>
      </div>
    </InteriorPage>
  );
}
