import Image from 'next/image';
import { useEffect, useRef, type KeyboardEvent } from 'react';
import { Icon } from '../icon';
import type { Photograph } from './photographs';

type PhotoDialogProps = {
  photo: Photograph;
  position: number;
  photoCount: number;
  opener: HTMLButtonElement;
  onDismiss: () => void;
  onStep: (direction: -1 | 1) => void;
};

export function PhotoDialog({ photo, position, photoCount, opener, onDismiss, onStep }: PhotoDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, [opener]);

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    event.preventDefault();
    onStep(event.key === 'ArrowLeft' ? -1 : 1);
  }

  return (
    <dialog
      ref={dialogRef}
      className="gallery-dialog"
      aria-label="Photographies du ministère"
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
      onKeyDown={onKeyDown}
    >
      <div className="gallery-dialog-inner">
        <button
          type="button"
          className="gallery-close"
          aria-label="Fermer la photographie"
          onClick={onDismiss}
          autoFocus
        >
          <Icon name="close" />
        </button>
        <button
          type="button"
          className="gallery-prev"
          aria-label="Photographie précédente"
          onClick={() => onStep(-1)}
        >
          <Icon name="chevron-left" />
        </button>
        <figure>
          <Image
            className="gallery-full-image"
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(max-width: 900px) 94vw, 1100px"
          />
          <figcaption className="gallery-lightbox-caption" aria-live="polite" aria-atomic="true">
            <span>{photo.caption}</span>
            <span>{position} / {photoCount}</span>
          </figcaption>
        </figure>
        <button
          type="button"
          className="gallery-next"
          aria-label="Photographie suivante"
          onClick={() => onStep(1)}
        >
          <Icon name="chevron-right" />
        </button>
      </div>
    </dialog>
  );
}
