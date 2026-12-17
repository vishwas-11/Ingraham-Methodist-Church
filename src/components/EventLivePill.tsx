'use client';

import { useLiveStatus } from '@/hooks/useLiveStatus';
import { isEventStreamableNow } from '@/utils/live-schedule';

export default function EventLivePill({ eventSlug }: { eventSlug: string }) {
  const { isEffectivelyLive } = useLiveStatus();

  if (!isEffectivelyLive || !isEventStreamableNow(eventSlug)) {
    return null;
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-mono font-bold tracking-wider uppercase border border-red-400 shadow-[0_0_12px_rgba(239,68,68,0.85)] animate-pulse">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-85"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
      </span>
      LIVE NOW
    </span>
  );
}
