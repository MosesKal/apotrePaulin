'use client';

import { useState } from 'react';
import { ExternalLink } from '@/components/external-link';
import { Icon } from '@/components/icon';
import { ConferencePlayer } from './conference-player';
import { featuredConference, schoolBroadcasts, type ConferenceVideo } from './program';
import { useLiveConference } from './use-live-conference';

export function ConferenceBroadcast() {
  const liveVideo = useLiveConference();
  const [selectedVideo, setSelectedVideo] = useState<ConferenceVideo | null>(null);
  const availableVideo = liveVideo && liveVideo.videoId !== featuredConference.videoId
    ? liveVideo
    : featuredConference;
  const video = selectedVideo ?? availableVideo;
  const isLive = liveVideo?.videoId === video.videoId;

  return (
    <section className="conference-broadcast" id="diffusion" aria-labelledby="broadcast-title">
      <div className="broadcast-copy">
        <p className={isLive ? 'broadcast-status broadcast-status-live' : 'broadcast-status'} aria-live="polite">
          {isLive ? 'En direct sur YouTube' : 'Diffusion et replay'}
        </p>
        <h2 id="broadcast-title">{video.title}</h2>
        {video.videoId === featuredConference.videoId ? (
          <>
            <p>{featuredConference.edition} de l’École des Lecteurs de la Bible<br /> Avec l’Apôtre Paulin Mambwe</p>
            <ul className="broadcast-details">
              <li><Icon name="clock" /> <span>{featuredConference.dates}<br />{featuredConference.time}</span></li>
              <li><Icon name="pin" /> <span>{featuredConference.venue}</span></li>
            </ul>
          </>
        ) : (
          <p>Une diffusion de la chaîne officielle de l’École des Lecteurs de la Bible.</p>
        )}
        {liveVideo && liveVideo.videoId !== video.videoId && (
          <button type="button" className="button primary" onClick={() => setSelectedVideo(liveVideo)}>
            Afficher le direct <Icon name="play" />
          </button>
        )}
        <ExternalLink href={schoolBroadcasts} className="text-link">Voir les directs de l’École</ExternalLink>
      </div>
      <div className="broadcast-media">
        <ConferencePlayer key={video.videoId} video={video} onPlay={() => setSelectedVideo(video)} />
      </div>
    </section>
  );
}
