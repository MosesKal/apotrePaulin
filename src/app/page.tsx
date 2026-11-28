import { MinistryGallery } from '@/components/gallery/ministry-gallery';
import { BibleSchool } from './_home/bible-school';
import { Biography } from './_home/biography';
import { Conviction, HomeContact } from './_home/closing-sections';
import { Hero } from './_home/hero';
import { Pathways } from './_home/pathways';
import { ConferencePreview, TeachingPreview } from './_home/previews';
import { Resources } from './_home/resources';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pathways />
      <Biography />
      <TeachingPreview />
      <Resources />
      <BibleSchool />
      <ConferencePreview />
      <Conviction />
      <MinistryGallery />
      <HomeContact />
    </>
  );
}
