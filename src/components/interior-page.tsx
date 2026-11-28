import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from './icon';

type PageHeading = {
  label: string;
  title: string;
  intro: string;
  photo: string;
};

type InteriorPageProps = {
  heading: PageHeading;
  children: ReactNode;
  afterContent?: ReactNode;
  hideContactBanner?: boolean;
};

export function InteriorPage({ heading, children, afterContent, hideContactBanner }: InteriorPageProps) {
  const { label, title, intro, photo } = heading;

  return (
    <>
      <section className="page-head">
        <div className="page-head-photo" aria-hidden="true">
          <Image
            src={`/images/ministry/${photo}.jpg`}
            alt=""
            fill
            sizes="(max-width:760px) 100vw, 50vw"
            priority
          />
        </div>
        <div className="wrap">
          <div className="breadcrumb"><Link href="/">Accueil</Link> / {label.toLowerCase()}</div>
          <p className="eyebrow">{label}</p>
          <h1>{title}</h1>
          <p className="lead">{intro}</p>
        </div>
      </section>

      <section className="section wrap">{children}</section>
      {afterContent}

      {!hideContactBanner && (
        <section className="contact-banner">
          <div className="wrap">
            <h2>Continuons <em>l’échange.</em></h2>
            <Link className="button dark" href="/contact">
              Contact & invitations <Icon name="arrow-up-right" />
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
