import { NextRequest, NextResponse } from 'next/server';
import { topics } from '@/lib/feedConfig';
import { fetchAllFeeds } from '@/lib/feedParser';
import { getCached, setCache, clearCache } from '@/lib/feedCache';
import { FeedsApiResponse } from '@/lib/types';

export async function GET(request: NextRequest) {
  const force = request.nextUrl.searchParams.get('force') === 'true';

  if (force) {
    clearCache();
  }

  const cached = getCached();
  if (cached) {
    const response: FeedsApiResponse = {
      topics: cached,
      lastUpdated: new Date().toISOString(),
    };
    return NextResponse.json(response);
  }

  const feedData = await fetchAllFeeds(topics);
  setCache(feedData);

  const response: FeedsApiResponse = {
    topics: feedData,
    lastUpdated: new Date().toISOString(),
  };

  return NextResponse.json(response);
}
