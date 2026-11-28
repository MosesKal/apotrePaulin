'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Icon } from '../icon';
import { PhotoDialog } from './photo-dialog';
import { filters, photographs, type Filter } from './photographs';

type Selection = {
  index: number;
  opener: HTMLButtonElement;
};

export function MinistryGallery() {
  const [filter, setFilter] = useState<Filter>('Tous');
  const [selection, setSelection] = useState<Selection | null>(null);
  const visiblePhotographs = photographs.filter((photo) => filter === 'Tous' || photo.category === filter);
  const photoCount = visiblePhotographs.length;

  function step(direction: -1 | 1) {
    setSelection((current) => {
      if (!current) return null;

      return {
        ...current,
        index: (current.index + direction + photoCount) % photoCount,
      };
    });
  }

  return (
    <section className="section wrap gallery-section" id="en-images" aria-labelledby="gallery-heading">
      <div className="gallery-toolbar">
        <div>
          <p className="eyebrow">Instants de ministère</p>
          <h2 id="gallery-heading">Le ministère, <em>en images.</em></h2>
        </div>
        <div className="gallery-filters" role="group" aria-label="Filtrer les photographies">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              className="gallery-filter"
              aria-pressed={filter === item}
              aria-controls="ministry-gallery-grid"
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="gallery-grid" id="ministry-gallery-grid">
        {visiblePhotographs.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            className={`gallery-item gallery-item-${photo.id}`}
            aria-label={`Agrandir la photo : ${photo.caption}`}
            aria-haspopup="dialog"
            onClick={(event) => setSelection({ index, opener: event.currentTarget })}
          >
            <span className="gallery-image">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 600px) 90vw, (max-width: 900px) 45vw, 30vw"
              />
              <span className="gallery-expand" aria-hidden="true">
                <Icon name="expand" />
              </span>
            </span>
            <span className="gallery-caption">
              <span>{photo.caption}</span>
              <span className="gallery-category">{photo.category}</span>
            </span>
          </button>
        ))}
      </div>

      {selection && (
        <PhotoDialog
          photo={visiblePhotographs[selection.index]}
          position={selection.index + 1}
          photoCount={photoCount}
          opener={selection.opener}
          onDismiss={() => setSelection(null)}
          onStep={step}
        />
      )}
    </section>
  );
}
