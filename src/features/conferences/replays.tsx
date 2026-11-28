import { ExternalLink } from '@/components/external-link';
import { ConferencePlayer } from './conference-player';
import { conferenceReplays, schoolYouTube } from './program';

const replayDate = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' });

export function ConferenceReplays() {
  return (
    <section className="conference-replays" id="replays" aria-labelledby="replays-title">
      <div className="conference-section-heading">
        <h2 id="replays-title">Conférences en replay</h2>
        <ExternalLink href={schoolYouTube} className="text-link">Chaîne YouTube de l’École</ExternalLink>
      </div>
      <div className="conference-replay-grid">
        {conferenceReplays.map((replay) => (
          <article className="conference-replay" key={replay.videoId}>
            <div className="conference-replay-heading">
              <p>{replay.edition} <span aria-hidden="true">·</span>{' '}
                <time dateTime={replay.recordedOn}>{replayDate.format(new Date(replay.recordedOn))}</time>
              </p>
              <h3>{replay.title}</h3>
            </div>
            <ConferencePlayer video={replay} />
          </article>
        ))}
      </div>
    </section>
  );
}
