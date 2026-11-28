import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/icon';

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
        <p>Apôtre, pasteur de Bel-Air Fizi, auteur et conférencier, Paulin Mambwe consacre son ministère à l’enseignement de la Parole et à la formation des enfants de Dieu.</p>
        <div className="role-list">
          <span>Ministère pastoral</span>
          <span>Enseignement biblique</span>
          <span>Écriture & transmission</span>
        </div>
        <Link className="text-link" href="/a-propos">
          Découvrir l’homme et son parcours <Icon name="arrow-up-right" />
        </Link>
      </div>
    </section>
  );
}
