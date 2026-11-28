import { MinistryGallery } from '@/components/gallery/ministry-gallery';
import { InteriorPage } from '@/components/interior-page';

const heading = {
  label: 'PHOTOS & MÉDIAS',
  title: 'Le ministère en images',
  intro: 'Des photographies de prédications, de rencontres et de moments de transmission.',
  photo: 'assemblee',
};

export const metadata = { title: heading.title };

export default function MediaPage() {
  return (
    <InteriorPage heading={heading} afterContent={<MinistryGallery />}>
      <div className="media-intro">
        <p className="eyebrow">UNE MÉMOIRE EN IMAGES</p>
        <p>Retrouvez les photographies du ministère dans la galerie.</p>
      </div>
    </InteriorPage>
  );
}
