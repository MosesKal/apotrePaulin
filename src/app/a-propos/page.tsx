import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from '@/components/external-link';
import { Icon } from '@/components/icon';
import { InteriorPage } from '@/components/interior-page';
import { churchLinks } from '@/components/site/site-details';

const heading = {
  label: 'L’HOMME & LE MINISTÈRE',
  title: 'Une vie consacrée à la Parole.',
  intro: 'Apôtre, pasteur, enseignant biblique, auteur et conférencier : plusieurs responsabilités, une même vocation de transmission.',
  photo: 'portrait-ministere',
};

export const metadata = { title: heading.title };

export default function AboutPage() {
  return (
    <InteriorPage heading={heading}>
      <div className="content-grid">
        <figure className="about-portrait">
          <Image
            src="/images/paulin-mambwe.jpg"
            alt="Portrait de l’Apôtre Paulin Mambwe, vêtu d’un costume noir"
            width={843}
            height={1264}
            className="about-photo"
          />
          <figcaption>APÔTRE PAULIN MAMBWE · PORTRAIT</figcaption>
        </figure>
        <div className="prose">
          <p className="eyebrow">PAULIN MAMBWE</p>
          <h2>Enseigner les Écritures.<br />Former des disciples.</h2>
          <p>Paulin Mambwe est pasteur titulaire et visionnaire de l’église locale Le Camp de Jésus-Christ Bel-Air Fizi, à Lubumbashi, et apôtre dans la Communauté des Églises Le Camp de Jésus-Christ.</p>
          <p>Docteur de l’École des Lecteurs de la Bible, il encourage une lecture complète et régulière des Écritures. Son ministère se déploie à travers l’enseignement biblique, les conférences et l’écriture.</p>
          <h2>La Parole, au quotidien.</h2>
          <p>Connaître Dieu, vivre Sa Parole et Le servir selon Sa volonté : cette mission donne un sens commun aux différentes dimensions de son ministère.</p>
          <div className="link-group">
            <ExternalLink href={churchLinks.home} className="button dark">Visiter le site de l’église</ExternalLink>
            <Link href="/ecole-des-lecteurs" className="text-link">
              Découvrir l’École des Lecteurs <Icon name="arrow-right" />
            </Link>
          </div>
        </div>
      </div>
    </InteriorPage>
  );
}
