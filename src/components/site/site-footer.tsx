import Image from 'next/image';
import Link from 'next/link';
import { schoolYouTube } from '@/features/conferences/program';
import { ExternalLink } from '../external-link';
import { Icon } from '../icon';
import { apostleName, churchLinks, localChurchName, logo } from './site-details';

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
          <Link href="/contact">Contact et invitations <Icon name="arrow-up-right" /></Link>
          <ExternalLink href={churchLinks.home}>Site de l’{localChurchName}</ExternalLink>
          <ExternalLink href={schoolYouTube}>L’École sur YouTube</ExternalLink>
        </div>
      </div>
      <div className="footer-bottom wrap">
        <span>© {new Date().getFullYear()} {apostleName}</span>
        <span>La Parole au cœur de la vie.</span>
        <a href="#contenu">Retour en haut <Icon name="arrow-up" /></a>
      </div>
    </footer>
  );
}
