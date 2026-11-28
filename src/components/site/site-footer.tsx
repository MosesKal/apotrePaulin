import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '../icon';
import { churchAboutUrl, logo } from './site-details';

export function SiteFooter() {
  return (
    <footer>
      <div className="footer-main wrap">
        <div className="footer-brand">
          <Link href="/" className="footer-logo-box">
            <Image {...logo} alt="Apôtre Paulin Mambwe — Accueil" className="footer-logo" />
          </Link>
          <p>Enseigner les Écritures.<br />Former des disciples.<br />Transmettre l’essentiel.</p>
        </div>
        <div>
          <span className="eyebrow">LE MINISTÈRE</span>
          <Link href="/a-propos">L’homme & sa vocation</Link>
          <Link href="/enseignements">Les enseignements</Link>
          <Link href="/livres">Les ouvrages</Link>
        </div>
        <div>
          <span className="eyebrow">GRANDIR ENSEMBLE</span>
          <Link href="/ecole-des-lecteurs">École des Lecteurs de la Bible</Link>
          <Link href="/conferences">Conférences & rencontres</Link>
          <Link href="/agenda">Agenda</Link>
          <Link href="/medias">Médias & photos</Link>
        </div>
        <div>
          <span className="eyebrow">RESTONS EN LIEN</span>
          <Link href="/contact">Contact & invitations <Icon name="arrow-up-right" /></Link>
          <a href={churchAboutUrl} target="_blank" rel="noreferrer">
            Église Bel-Air Fizi <Icon name="arrow-up-right" />
          </a>
          <p>Une foi qui se nourrit.<br />Une connaissance qui se partage.</p>
        </div>
      </div>
      <div className="footer-bottom wrap">
        <span>© {new Date().getFullYear()} Paulin Mambwe</span>
        <span>La Parole au cœur de la vie.</span>
        <a href="#contenu">Retour en haut <Icon name="arrow-up" /></a>
      </div>
    </footer>
  );
}
