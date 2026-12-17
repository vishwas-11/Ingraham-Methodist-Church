import { createClient } from '@supabase/supabase-js';
import SermonsClient from './SermonsClient';

// Cache at Vercel Edge CDN for 1 hour; automatically invalidated via revalidatePath('/sermons')
// whenever the Sunday cron or YouTube webhook updates sermons or live status.
export const revalidate = 3600;

export default async function Sermons() {
  // Use cookie-less public client so Next.js can statically cache (ISR) this route
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );

  const [{ data: liveStatus }, { data: pastSermons }] = await Promise.all([
    supabase.from('live_status').select('*').eq('id', 1).single(),
    supabase
      .from('past_sermons')
      .select('*')
      .order('published_at', { ascending: false })
      .limit(10),
  ]);

  return (
    <SermonsClient
      initialLiveStatus={liveStatus || null}
      initialPastSermons={pastSermons || []}
    />
  );
}
