import { findLiveConference } from '@/features/conferences/youtube-live';

export async function GET() {
  return Response.json(await findLiveConference(), {
    headers: { 'Cache-Control': 'no-store' },
  });
}
