import type { ConferenceVideo } from './program';

const channelStreamsUrl = 'https://www.youtube.com/channel/UCQVSuK4EtMRpxzA_ZBijX8w/streams';

type ThumbnailOverlay = {
  thumbnailBottomOverlayViewModel?: {
    badges?: { thumbnailBadgeViewModel?: { badgeStyle?: string } }[];
  };
};

type VideoCard = {
  lockupViewModel?: {
    contentId?: string;
    contentType?: string;
    metadata?: { lockupMetadataViewModel?: { title?: { content?: string } } };
    contentImage?: { thumbnailViewModel?: { overlays?: ThumbnailOverlay[] } };
  };
};

type StreamsPage = {
  contents?: {
    twoColumnBrowseResultsRenderer?: {
      tabs?: {
        tabRenderer?: {
          selected?: boolean;
          content?: {
            richGridRenderer?: {
              contents?: { richItemRenderer?: { content?: VideoCard } }[];
            };
          };
        };
      }[];
    };
  };
};

export function parseLiveConference(html: string): ConferenceVideo | null {
  // YouTube exposes the public Streams tab as page data. Missing metadata leaves the player available.
  const initialData = html.match(/\bytInitialData\s*=\s*(\{[\s\S]*?\});\s*<\/script>/)?.[1];
  if (!initialData) return null;

  try {
    const page: StreamsPage = JSON.parse(initialData);
    const tab = page.contents?.twoColumnBrowseResultsRenderer?.tabs?.find((item) => item.tabRenderer?.selected);
    const cards = tab?.tabRenderer?.content?.richGridRenderer?.contents ?? [];

    for (const card of cards) {
      const video = card.richItemRenderer?.content?.lockupViewModel;
      const videoId = video?.contentId;
      const title = video?.metadata?.lockupMetadataViewModel?.title?.content?.trim();
      const overlays = video?.contentImage?.thumbnailViewModel?.overlays;
      const isLive = overlays?.some((overlay) =>
        overlay.thumbnailBottomOverlayViewModel?.badges?.some((badge) =>
          badge.thumbnailBadgeViewModel?.badgeStyle === 'THUMBNAIL_OVERLAY_BADGE_STYLE_LIVE',
        ),
      );

      if (isLive && title && /\b(?:ConfBib|Conférence biblique)\b/i.test(title)
        && videoId && /^[\w-]{11}$/.test(videoId) && video?.contentType === 'LOCKUP_CONTENT_TYPE_VIDEO') {
        return { videoId, title };
      }
    }
  } catch {
    return null;
  }

  return null;
}

async function fetchLiveConference(): Promise<ConferenceVideo | null> {
  try {
    const response = await fetch(channelStreamsUrl, {
      signal: AbortSignal.timeout(5000),
      cache: 'no-store',
    });

    return response.ok ? parseLiveConference(await response.text()) : null;
  } catch {
    return null;
  }
}

let cachedLiveConference: { expiresAt: number; result: Promise<ConferenceVideo | null> } | undefined;

export function findLiveConference() {
  const now = Date.now();
  if (cachedLiveConference && now < cachedLiveConference.expiresAt) return cachedLiveConference.result;

  const result = fetchLiveConference();
  cachedLiveConference = { expiresAt: now + 45_000, result };
  return result;
}
