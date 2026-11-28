import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from '@/components/external-link';
import { Icon } from '@/components/icon';
import { churchLinks } from '@/components/site/site-details';

export function Biography() {
  return (
    <section className="section wrap biography" id="le-ministere">
      <div className="bio-composition">
        <div className="bio-image">
          <Image
            src="/images/ministry/portrait-ministere.jpg"
            alt="Paulin Mambwe enseignant au pupitre"
            fill
            sizes="(max-width: 760px) 90vw, 40vw"
          />
        </div>
        <div className="bio-label">
          <span>UNE VIE CONSACRÉE À</span>
          <p>l’essentiel.</p>
          <span className="bio-label-star" aria-hidden>
            <Icon name="star" />
          </span>
        </div>
        <div className="photo-index">
          PAULIN MAMBWE / L’HOMME & LE MINISTÈRE
        </div>
      </div>
      <div className="bio-copy">
        <p className="eyebrow"><span className="accent-line" /> UNE VOCATION, PLUSIEURS CHEMINS</p>
        <h2>Connaître Dieu.<br />Et le faire <em>connaître.</em></h2>
        <p className="intro-text">Au cœur de son ministère, une conviction : la connaissance des Écritures nourrit une foi vécue au quotidien.</p>
        <p>Paulin Mambwe est pasteur titulaire et visionnaire du Camp de Jésus-Christ Bel-Air Fizi, à Lubumbashi. Docteur de l’École des Lecteurs de la Bible, il se consacre à l’enseignement de la Parole et à la formation de disciples.</p>
        <div className="role-list">
          <span>Ministère pastoral</span>
          <span>Enseignement biblique</span>
          <span>Écriture & transmission</span>
        </div>
        <div className="link-group">
          <ExternalLink href={churchLinks.home} className="button dark">Visiter le site de l’église</ExternalLink>
          <Link className="text-link" href="/a-propos">
            Découvrir son parcours <Icon name="arrow-right" />
          </Link>
        </div>
      </div>
    </section>
  );
}
