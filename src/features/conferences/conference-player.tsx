'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ExternalLink } from '@/components/external-link';
import { Icon } from '@/components/icon';
import { youtubeWatchUrl, type ConferenceVideo } from './program';

type ConferencePlayerProps = {
  video: ConferenceVideo;
  onPlay?: () => void;
};

function focusPlayer(frame: HTMLIFrameElement | null) {
  frame?.focus();
}

export function ConferencePlayer({ video, onPlay }: ConferencePlayerProps) {
  const [playing, setPlaying] = useState(false);
  const { videoId, title } = video;

  function play() {
    onPlay?.();
    setPlaying(true);
  }

  return (
    <>
      <div className="conference-player">
        {playing ? (
          <iframe
            ref={focusPlayer}
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            className="conference-poster"
            onClick={play}
            aria-label={`Lancer la vidéo : ${title}`}
          >
            <Image
              src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
              alt=""
              fill
              unoptimized
            />
            <span className="conference-play"><Icon name="play" /> Lancer la vidéo</span>
          </button>
        )}
      </div>
      <ExternalLink
        href={youtubeWatchUrl(videoId)}
        className="text-link"
        aria-label={`Regarder « ${title} » sur YouTube`}
      >
        Regarder sur YouTube
      </ExternalLink>
    </>
  );
}
