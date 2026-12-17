import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { createClient } from '@supabase/supabase-js';
import { checkLiveStatusFromYouTube, autoRenewYouTubeSubscription } from '@/utils/youtube-sync';
import { isLiveMonitoringWindow } from '@/utils/live-schedule';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

/** Minimum interval between YouTube API checks for unauthenticated client polls (2 minutes). */
const CHECK_COOLDOWN_MS = 2 * 60 * 1000;

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const secret = url.searchParams.get('secret') || request.headers.get('Authorization')?.split('Bearer ')[1];
    const cronSecret = process.env.CRON_SECRET;
    const isAuthorizedCron = Boolean(cronSecret && secret === cronSecret);
    const inMonitoringWindow = isLiveMonitoringWindow();

    // 1. Verify cron secret for calls outside active monitoring windows
    if (cronSecret && !isAuthorizedCron && process.env.NODE_ENV === 'production' && !inMonitoringWindow) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
    const { data: currentStatus } = await supabaseAdmin
      .from('live_status')
      .select('is_live, video_id, last_checked')
      .eq('id', 1)
      .single();

    // 2. Outside monitoring windows: clear any stale is_live = true immediately without wasting quota
    if (!inMonitoringWindow) {
      if (currentStatus?.is_live) {
        await supabaseAdmin
          .from('live_status')
          .update({
            is_live: false,
            platform: null,
            video_id: null,
            embed_url: null,
            title: null,
            thumbnail_url: null,
            last_checked: new Date().toISOString(),
          })
          .eq('id', 1);
        revalidatePath('/sermons');
      }

      if (isAuthorizedCron) {
        await autoRenewYouTubeSubscription();
      }

      return NextResponse.json({ success: true, isLive: false, outsideWindow: true });
    }

    // 3. Server-side cooldown during active monitoring windows to protect YouTube API quota
    if (!isAuthorizedCron && currentStatus?.last_checked) {
      const elapsedMs = Date.now() - new Date(currentStatus.last_checked).getTime();
      if (!Number.isNaN(elapsedMs) && elapsedMs < CHECK_COOLDOWN_MS) {
        return NextResponse.json({
          success: true,
          isLive: Boolean(currentStatus.is_live),
          videoId: currentStatus.video_id ?? null,
          cached: true,
        });
      }
    }

    // 4. Verify live status directly with YouTube API (runs even when is_live is true, so ended streams reset)
    const result = await checkLiveStatusFromYouTube();
    if (Boolean(currentStatus?.is_live) !== result.isLive) {
      revalidatePath('/sermons');
    }

    // 5. Auto-renew YouTube Webhook subscription on cron calls
    if (isAuthorizedCron) {
      await autoRenewYouTubeSubscription();
    }

    return NextResponse.json({ success: true, isLive: result.isLive, videoId: result.videoId });
  } catch (error: unknown) {
    console.error('Check live error:', error);
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
