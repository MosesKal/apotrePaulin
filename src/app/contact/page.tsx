import { Icon } from '@/components/icon';
import { InteriorPage } from '@/components/interior-page';
import { churchAboutUrl } from '@/components/site/site-details';

const heading = {
  label: 'CONTACT & INVITATIONS',
  title: 'Commençons par un échange.',
  intro: 'Une question sur le ministère, l’École des Lecteurs de la Bible ou une invitation à une rencontre biblique ?',
  photo: 'culte',
};

export const metadata = { title: heading.title };

export default function ContactPage() {
  return (
    <InteriorPage heading={heading} hideContactBanner>
      <p className="notice">Les coordonnées directes du ministère seront publiées prochainement. Vous pouvez, en attendant, passer par les contacts de l’église Bel-Air Fizi.</p>
      <div className="contact-options">
        <div className="contact-option">
          <p className="eyebrow">RENSEIGNEMENTS</p>
          <h2>Contacter l’église</h2>
          <p>Retrouvez les coordonnées et les informations de contact sur le site de l’église locale.</p>
          <a
            href={`${churchAboutUrl}#contact`}
            target="_blank"
            rel="noreferrer"
            className="button dark"
          >
            Voir les contacts de Bel-Air Fizi <Icon name="arrow-up-right" />
          </a>
        </div>
        <div className="contact-option">
          <p className="eyebrow">INVITATIONS</p>
          <h2>Préparer une invitation</h2>
          <p>Pour faciliter votre échange avec l’équipe, préparez le nom de votre organisation, le lieu, les dates envisagées, le thème et vos coordonnées.</p>
          <p>La demande pourra être orientée par l’église vers les interlocuteurs du ministère.</p>
        </div>
      </div>
    </InteriorPage>
  );
}
