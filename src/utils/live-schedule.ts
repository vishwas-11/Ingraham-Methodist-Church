/**
 * Live Broadcast Schedule & Monitoring Windows
 *
 * Defines standard recurring Sunday live broadcast windows and one-off special event windows.
 * Safe for use in both client and server components.
 */

export interface SpecialLiveEvent {
  id: string;
  date: string; // YYYY-MM-DD in Asia/Kolkata timezone
  startHour: number; // 24-hour format
  startMinute: number;
  endHour: number;
  endMinute: number;
  title: string;
  slug?: string;
}

export interface LiveStatusRecord {
  is_live?: boolean | null;
  last_checked?: string | null;
  embed_url?: string | null;
}

/** Max age of `last_checked` before a `live_status` row is considered stale (30 minutes). */
export const LIVE_STATUS_MAX_AGE_MS = 30 * 60 * 1000;

/** Sunday monitoring window in IST: 9:45 AM – 1:45 PM IST (15-min buffer around 10:00 AM – 1:30 PM service). */
export const SUNDAY_LIVE_START_MINUTES = 9 * 60 + 45; // 9:45 AM IST
export const SUNDAY_LIVE_END_MINUTES = 13 * 60 + 45; // 1:45 PM IST

export const SPECIAL_LIVE_EVENTS: SpecialLiveEvent[] = [
  {
    id: 'christmas-cantata-service-2026',
    date: '2026-12-18', // Friday, Dec 18, 2026
    startHour: 17,
    startMinute: 45, // 5:45 PM IST (15-min pre-service buffer)
    endHour: 21,
    endMinute: 30, // 9:30 PM IST
    title: 'Christmas Cantata Service — A Musical Celebration of Christmas',
    slug: 'christmas-cantata-service-2026',
  },
  {
    id: 'shubh-sandesh-worship-his-majesty-dr-vijay-benedict-2026',
    date: '2026-11-03', // Tuesday, Nov 3, 2026
    startHour: 16,
    startMinute: 30, // 4:30 PM IST (pre-service preparation)
    endHour: 22,
    endMinute: 30, // 10:30 PM IST (concert conclusion)
    title: 'Shubh Sandesh & Worship His Majesty ft. Dr. Vijay Benedict',
    slug: 'shubh-sandesh-worship-his-majesty',
  },
];

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

/**
 * Extracts reliable Asia/Kolkata date/time components using Intl.DateTimeFormat,
 * avoiding cross-browser Date.parse(toLocaleString(...)) inconsistencies.
 */
export function getISTDateParts(date = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';

  const year = Number(get('year'));
  const month = get('month');
  const day = get('day');
  const weekday = get('weekday');
  const rawHour = Number(get('hour'));
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number(get('minute'));

  return {
    year,
    month: Number(month),
    day: Number(day),
    dateStr: `${year}-${month}-${day}`,
    dayOfWeek: WEEKDAY_MAP[weekday] ?? 0,
    hour,
    minute,
    totalMinutes: hour * 60 + minute,
  };
}

/**
 * Returns formatted YYYY-MM-DD string in Asia/Kolkata timezone.
 */
export function getISTDateString(date = new Date()): string {
  return getISTDateParts(date).dateStr;
}

/**
 * Determines whether the current time is within an active live monitoring window:
 * 1. Regular Sunday Church Service: Sundays 9:45 AM – 1:45 PM IST
 * 2. Special Events: Any event listed in SPECIAL_LIVE_EVENTS during its date and time window
 */
export function isLiveMonitoringWindow(date = new Date()): boolean {
  const { dayOfWeek, totalMinutes, dateStr } = getISTDateParts(date);

  // 1. Regular Sunday Church Service: 9:45 AM – 1:45 PM IST
  if (
    dayOfWeek === 0 &&
    totalMinutes >= SUNDAY_LIVE_START_MINUTES &&
    totalMinutes < SUNDAY_LIVE_END_MINUTES
  ) {
    return true;
  }

  // 2. Special one-off events
  for (const event of SPECIAL_LIVE_EVENTS) {
    if (dateStr === event.date) {
      const startMin = event.startHour * 60 + event.startMinute;
      const endMin = event.endHour * 60 + event.endMinute;
      if (totalMinutes >= startMin && totalMinutes <= endMin) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Returns the active special event if current time is within its window.
 */
export function getActiveSpecialEvent(date = new Date()): SpecialLiveEvent | undefined {
  const { totalMinutes, dateStr } = getISTDateParts(date);

  return SPECIAL_LIVE_EVENTS.find((event) => {
    if (dateStr !== event.date) return false;
    const startMin = event.startHour * 60 + event.startMinute;
    const endMin = event.endHour * 60 + event.endMinute;
    return totalMinutes >= startMin && totalMinutes <= endMin;
  });
}

/**
 * Strict UI guard: returns true ONLY when:
 * 1. We are inside an active Sunday or Special Event monitoring window, AND
 * 2. `live_status.is_live` is true, AND
 * 3. `live_status.last_checked` is fresh (within LIVE_STATUS_MAX_AGE_MS).
 */
export function isLiveStatusEffectivelyLive(
  liveStatus: LiveStatusRecord | null | undefined,
  date = new Date()
): boolean {
  if (!liveStatus?.is_live) return false;
  if (!isLiveMonitoringWindow(date)) return false;

  if (!liveStatus.last_checked) return false;
  const checkedMs = new Date(liveStatus.last_checked).getTime();
  if (Number.isNaN(checkedMs)) return false;

  return date.getTime() - checkedMs <= LIVE_STATUS_MAX_AGE_MS;
}

/**
 * Returns true if the given event slug is eligible to display a live YouTube stream
 * during the current monitoring window.
 */
export function isEventStreamableNow(eventSlug: string, date = new Date()): boolean {
  if (!isLiveMonitoringWindow(date)) return false;

  const activeSpecial = getActiveSpecialEvent(date);
  if (activeSpecial?.slug === eventSlug) return true;

  const { dayOfWeek, totalMinutes } = getISTDateParts(date);
  if (
    eventSlug === 'sunday-divine-worship' &&
    dayOfWeek === 0 &&
    totalMinutes >= SUNDAY_LIVE_START_MINUTES &&
    totalMinutes < SUNDAY_LIVE_END_MINUTES
  ) {
    return true;
  }

  return false;
}
