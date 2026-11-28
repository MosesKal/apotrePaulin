import { localChurchName } from '@/components/site/site-details';

export type ConferenceVideo = {
  videoId: string;
  title: string;
};

type ConferenceReplay = ConferenceVideo & {
  edition: string;
  recordedOn: string;
};

export const schoolYouTube = 'https://www.youtube.com/@Officiellecteurdelabible';
export const schoolBroadcasts = `${schoolYouTube}/streams`;

export const featuredConference = {
  videoId: 'HNU2Fn2vRVI',
  title: 'L’Église de Jérusalem – Conclusion',
  edition: '35ᵉ conférence biblique',
  dates: '28 et 29 novembre 2026',
  time: '14 h 30 – 18 h, heure de Lubumbashi',
  venue: `${localChurchName}, Lubumbashi`,
};

export const conferenceReplays: readonly ConferenceReplay[] = [
  {
    videoId: '0AnqLBpMqYQ',
    title: 'La mission de Jésus',
    edition: '3ᵉ conférence biblique',
    recordedOn: '2026-11-15',
  },
  {
    videoId: 'YmtzSPUdpgs',
    title: 'L’Église de Jérusalem – Partie 2',
    edition: '34ᵉ conférence biblique',
    recordedOn: '2026-07-26',
  },
];

export function youtubeWatchUrl(videoId: string) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}
