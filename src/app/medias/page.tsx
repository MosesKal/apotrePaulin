import { MinistryGallery } from '@/components/gallery/ministry-gallery';
import { InteriorPage } from '@/components/interior-page';

const heading = {
  label: 'PHOTOS & MÉDIAS',
  title: 'Le ministère en images.',
  intro: 'Des photographies de prédications, de rencontres et de moments de transmission.',
  photo: 'assemblee',
};

export const metadata = { title: heading.title };

export default function MediaPage() {
  return (
    <InteriorPage heading={heading} afterContent={<MinistryGallery />}>
      <div className="media-intro">
        <p className="eyebrow">UNE MÉMOIRE EN IMAGES</p>
        <p>Cette sélection rassemble des photographies du ministère. Les vidéos et les interviews pourront rejoindre cette page lorsque leurs sources officielles seront confirmées.</p>
      </div>
    </InteriorPage>
  );
}
