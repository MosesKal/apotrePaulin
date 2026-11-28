import { ExternalLink } from '@/components/external-link';
import { InteriorPage } from '@/components/interior-page';
import { churchLinks, localChurchName } from '@/components/site/site-details';

const heading = {
  label: 'CONTACT & INVITATIONS',
  title: 'Contact et invitations',
  intro: 'Une question sur le ministère, l’École des Lecteurs de la Bible ou une invitation à une rencontre biblique ?',
  photo: 'culte',
};

export const metadata = { title: heading.title };

export default function ContactPage() {
  return (
    <InteriorPage heading={heading} hideContactBanner>
      <p className="notice">Pour toute question ou invitation, passez par l’{localChurchName}.</p>
      <div className="contact-options">
        <div className="contact-option">
          <p className="eyebrow">RENSEIGNEMENTS</p>
          <h2>Joindre le ministère</h2>
          <p>Les coordonnées sont disponibles sur le site de l’église.</p>
          <ExternalLink href={churchLinks.contact} className="button dark">
            Voir les coordonnées
          </ExternalLink>
        </div>
        <div className="contact-option">
          <p className="eyebrow">INVITATIONS</p>
          <h2>Préparer une invitation</h2>
          <p>Indiquez votre organisation, le lieu, les dates envisagées, le thème et vos coordonnées.</p>
          <p>L’église peut transmettre votre demande au ministère.</p>
        </div>
      </div>
    </InteriorPage>
  );
}
