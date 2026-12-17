'use client';

import { useEffect, useMemo, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import {
  isLiveMonitoringWindow,
  isLiveStatusEffectivelyLive,
  LiveStatusRecord,
} from '@/utils/live-schedule';

export interface LiveStatusState extends LiveStatusRecord {
  id?: number;
  platform?: string | null;
  video_id?: string | null;
  embed_url?: string | null;
  title?: string | null;
  thumbnail_url?: string | null;
}

interface UseLiveStatusOptions {
  initialLiveStatus?: LiveStatusState | null;
  pollDuringWindow?: boolean;
}

const CLIENT_POLL_MS = 2 * 60 * 1000;
const CLOCK_TICK_MS = 30 * 1000;

export function useLiveStatus(options: UseLiveStatusOptions = {}) {
  const { initialLiveStatus = null, pollDuringWindow = false } = options;
  const [liveStatus, setLiveStatus] = useState<LiveStatusState | null>(initialLiveStatus);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    let active = true;

    const fetchStatus = async () => {
      try {
        const { data } = await supabase
          .from('live_status')
          .select('*')
          .eq('id', 1)
          .single();

        if (!active || !data) return;
        const row = data as LiveStatusState;
        setLiveStatus(row);

        // During active monitoring windows, trigger server-throttled YouTube verification
        // if DB is not live or last_checked is stale.
        if (pollDuringWindow && isLiveMonitoringWindow() && !isLiveStatusEffectivelyLive(row)) {
          await fetch('/api/cron/check-live');
        }
      } catch (err) {
        console.error('Failed to fetch live status:', err);
      }
    };

    fetchStatus();

    const channel = supabase
      .channel(`live-status-${pollDuringWindow ? 'poller' : 'listener'}-${Math.random().toString(36).slice(2, 8)}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'live_status',
          filter: 'id=eq.1',
        },
        (payload) => {
          if (active) {
            setLiveStatus(payload.new as LiveStatusState);
          }
        }
      )
      .subscribe();

    const tickInterval = setInterval(() => {
      if (active) setNowMs(Date.now());
    }, CLOCK_TICK_MS);

    let pollInterval: ReturnType<typeof setInterval> | null = null;
    if (pollDuringWindow) {
      pollInterval = setInterval(() => {
        if (active && isLiveMonitoringWindow()) {
          fetch('/api/cron/check-live').catch(() => {});
        }
      }, CLIENT_POLL_MS);
    }

    return () => {
      active = false;
      clearInterval(tickInterval);
      if (pollInterval) clearInterval(pollInterval);
      supabase.removeChannel(channel);
    };
  }, [supabase, pollDuringWindow]);

  const isEffectivelyLive = useMemo(
    () => isLiveStatusEffectivelyLive(liveStatus, new Date(nowMs)),
    [liveStatus, nowMs]
  );

  return { liveStatus, isEffectivelyLive };
}
