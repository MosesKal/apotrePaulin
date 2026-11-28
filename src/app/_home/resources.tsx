import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/icon';

export function Resources() {
  return (
    <section className="explore-section">
      <div className="section wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="accent-line" /> DES RESSOURCES POUR GRANDIR</p>
            <h2>À chaque pas,<br /><em>aller plus loin.</em></h2>
          </div>
          <p>Écouter, lire, se retrouver.<br />Autant de façons d’approfondir la Parole.</p>
        </div>
        <div className="editorial-grid">
          <Link href="/enseignements" className="editorial-card editorial-feature">
            <Image
              src="/images/ministry/enseignement.jpg"
              alt="L’Apôtre Paulin Mambwe pendant un enseignement"
              fill
              sizes="(max-width:760px) 90vw, 45vw"
            />
            <div className="editorial-overlay" />
            <span className="card-kicker">01 — ÉCOUTER & MÉDITER</span>
            <div className="editorial-content">
              <span className="card-circle" aria-hidden>
                <Icon name="arrow-up-right" />
              </span>
              <h3>Une Parole<br />qui nous construit.</h3>
              <p>Découvrir les enseignements</p>
            </div>
          </Link>
          <Link href="/conferences" className="editorial-card editorial-event">
            <Image
              src="/images/ministry/predication.jpg"
              alt="L’Apôtre Paulin Mambwe, micro à la main, sur une scène"
              fill
              sizes="(max-width:760px) 90vw, 30vw"
            />
            <div className="editorial-overlay" />
            <span className="card-kicker">02 — SE RETROUVER</span>
            <div className="editorial-content">
              <span className="card-circle" aria-hidden>
                <Icon name="arrow-up-right" />
              </span>
              <h3>Des rencontres.<br />Une même foi.</h3>
              <p>Conférences & rencontres</p>
            </div>
          </Link>
          <Link href="/livres" className="editorial-card editorial-books">
            <span className="card-kicker">03 — LIRE & APPROFONDIR</span>
            <div className="book-mark" aria-hidden>
              <svg
                width="160"
                height="140"
                viewBox="0 0 160 140"
                aria-hidden="true"
                focusable="false"
                fill="none"
              >
                <path
                  d="M80 117V31C59 15 33 14 12 20v86c24-6 48-2 68 11Zm0 0V31c21-16 47-17 68-11v86c-24-6-48-2-68 11Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M24 36c17-2 31 1 43 7M24 49c17-2 31 1 43 7M24 62c17-2 31 1 43 7M136 36c-17-2-31 1-43 7M136 49c-17-2-31 1-43 7M136 62c-17-2-31 1-43 7"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
            </div>
            <div className="editorial-content">
              <span className="card-circle" aria-hidden>
                <Icon name="arrow-up-right" />
              </span>
              <h3>Les mots restent.<br />La foi grandit.</h3>
              <p>Explorer les ouvrages</p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
