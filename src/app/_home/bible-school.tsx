import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/icon';

export function BibleSchool() {
  return (
    <section className="school-feature section wrap">
      <div className="school-photo">
        <Image
          src="/images/ministry/lecture.jpg"
          alt="Paulin Mambwe penché sur les Écritures au pupitre"
          fill
          sizes="(max-width:760px) 90vw, 45vw"
        />
        <div className="school-stamp">
          <span>ELB</span>
          <small>ÉCOLE DES LECTEURS<br />DE LA BIBLE</small>
        </div>
      </div>
      <div className="school-copy">
        <p className="eyebrow"><span className="accent-line" /> L’ÉCOLE DES LECTEURS DE LA BIBLE</p>
        <h2>Plus qu’une lecture.<br />Un chemin <em>de vie.</em></h2>
        <p>Lire la Bible entièrement. La lire régulièrement. Apprendre à connaître Dieu, à vivre Sa Parole et à Le servir selon Sa volonté.</p>
        <div className="school-steps">
          <div>
            <span>01</span>
            <h3>Lire</h3>
            <p>Faire des Écritures un rendez-vous régulier.</p>
          </div>
          <div>
            <span>02</span>
            <h3>Comprendre</h3>
            <p>Grandir dans la connaissance de Dieu.</p>
          </div>
          <div>
            <span>03</span>
            <h3>Vivre</h3>
            <p>Mettre la Parole au cœur du quotidien.</p>
          </div>
        </div>
        <div className="link-group">
          <Link className="button dark" href="/conferences">
            Voir les conférences <Icon name="play" />
          </Link>
          <Link className="text-link" href="/ecole-des-lecteurs">
            Découvrir l’École <Icon name="arrow-right" />
          </Link>
        </div>
      </div>
    </section>
  );
}
