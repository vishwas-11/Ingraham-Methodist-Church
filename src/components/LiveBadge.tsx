'use client';

import Link from 'next/link';
import { useLiveStatus } from '@/hooks/useLiveStatus';

export default function LiveBadge() {
  const { isEffectivelyLive } = useLiveStatus({ pollDuringWindow: true });

  if (!isEffectivelyLive) return null;

  return (
    <Link
      href="/sermons"
      className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-full font-mono text-[11px] font-bold tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(239,68,68,0.85)] animate-pulse-glow cursor-pointer border border-red-300/80 whitespace-nowrap shrink-0"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-85"></span>
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
      </span>
      <span>WE&apos;RE LIVE</span>
    </Link>
  );
}
