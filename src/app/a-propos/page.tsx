import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/icon';
import { InteriorPage } from '@/components/interior-page';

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
          <p>Pasteur de l’église locale Bel-Air Fizi et apôtre dans la Communauté des Églises Le Camp de Jésus-Christ, Paulin Mambwe œuvre à la formation des enfants de Dieu dans la connaissance de Sa Parole.</p>
          <p>Son ministère se déploie à travers l’enseignement biblique, les conférences et l’écriture. Responsable de l’École des Lecteurs de la Bible, il encourage une lecture complète, intense et régulière des Écritures.</p>
          <h2>La Parole, au quotidien.</h2>
          <p>Connaître Dieu, vivre Sa Parole et Le servir selon Sa volonté : cette mission donne un sens commun aux différentes dimensions de son ministère.</p>
          <Link href="/ecole-des-lecteurs" className="text-link">
            Découvrir l’École des Lecteurs <Icon name="arrow-up-right" />
          </Link>
        </div>
      </div>
    </InteriorPage>
  );
}
