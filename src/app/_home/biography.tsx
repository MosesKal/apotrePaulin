import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from '@/components/external-link';
import { Icon } from '@/components/icon';
import { apostleName, apostleRoles, churchLinks } from '@/components/site/site-details';

export function Biography() {
  return (
    <section className="section wrap biography" id="le-ministere">
      <div className="bio-composition">
        <div className="bio-image">
          <Image
            src="/images/ministry/portrait-ministere.jpg"
            alt={`L’${apostleName} enseignant au pupitre`}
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
          {apostleName.toUpperCase()} / L’HOMME & LE MINISTÈRE
        </div>
      </div>
      <div className="bio-copy">
        <p className="eyebrow"><span className="accent-line" /> LE MINISTÈRE</p>
        <h2>Apôtre<br /> <em>Paulin Mambwe</em></h2>
        <p className="intro-text">Il enseigne les Écritures et forme des disciples.</p>
        <p>L’{apostleName} est {apostleRoles}, à Lubumbashi.</p>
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
