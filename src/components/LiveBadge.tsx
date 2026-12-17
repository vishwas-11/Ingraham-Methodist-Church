'use client';

import Link from 'next/link';
import { useLiveStatus } from '@/hooks/useLiveStatus';

export default function LiveBadge() {
  const { isEffectivelyLive } = useLiveStatus({ pollDuringWindow: true });

  if (!isEffectivelyLive) return null;

  return (
    <Link
      href="/sermons"
      className="inline-flex items-center gap-2 bg-red-600/90 text-white px-4 py-1.5 rounded-full font-label-md hover:bg-red-500 transition-colors shadow-lg animate-pulse-glow cursor-pointer mb-6 border border-red-400"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
      </span>
      <span>WE&apos;RE LIVE</span>
    </Link>
  );
}
