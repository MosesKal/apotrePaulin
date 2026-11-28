'use client';

import { useEffect, useState } from 'react';
import type { ConferenceVideo } from './program';

export function useLiveConference() {
  const [liveVideo, setLiveVideo] = useState<ConferenceVideo | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;

    async function refresh() {
      try {
        const response = await fetch('/api/conferences/live', { signal: controller.signal });
        const live = response.ok ? await response.json() as ConferenceVideo | null : null;
        if (!controller.signal.aborted) setLiveVideo(live);
      } catch {
        if (!controller.signal.aborted) setLiveVideo(null);
      }

      if (!controller.signal.aborted) timer = setTimeout(refresh, 60_000);
    }

    void refresh();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, []);

  return liveVideo;
}
