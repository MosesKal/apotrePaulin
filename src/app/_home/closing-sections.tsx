import Link from 'next/link';
import { Icon } from '@/components/icon';

export function Conviction() {
  return (
    <section className="conviction">
      <div className="wrap">
        <span className="conviction-star" aria-hidden>
          <Icon name="star" />
        </span>
        <p className="eyebrow">LE CŒUR DU MINISTÈRE</p>
        <h2>Connaître Dieu.<br />Vivre Sa Parole.<br /><em>Transmettre l’essentiel.</em></h2>
        <div className="conviction-rule" />
        <p>Une même mission, au fil des enseignements,<br />des ouvrages et des rencontres.</p>
      </div>
    </section>
  );
}

export function HomeContact() {
  return (
    <section className="contact-banner">
      <div className="wrap">
        <div>
          <p className="eyebrow">UN ÉCHANGE PEUT TOUT COMMENCER</p>
          <h2>Et si nous poursuivions<br /><em>le chemin ensemble ?</em></h2>
        </div>
        <div>
          <Link className="button dark" href="/contact">
            Inviter l’Apôtre <Icon name="arrow-up-right" />
          </Link>
          <p>Conférence, enseignement ou rencontre biblique.</p>
        </div>
      </div>
    </section>
  );
}
