import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Calendar,
  Clock,
  ExternalLink,
  Heart,
  History,
  Map,
  MapPin,
  Music,
  PlayCircle,
  Video,
} from 'lucide-react';
import { getEventBySlug, eventsData } from '@/data/events';
import EventLivePlayer from '@/components/EventLivePlayer';
import EventLivePill from '@/components/EventLivePill';
import EventGalleryViewer from '@/components/EventGalleryViewer';

const DEFAULT_HERO_BG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB1_pjniqL-arApjXUBGHweyH7WHsNExebhQoD7MOS_Nldvop6GkwrgAc_Pu7mubOzoJbCD4cO4WEiTy7GEDCj2MI0QnszfKIFob88S_zDE2qz6h7xj0PfNOoSQET75KGICTCSEBkOMuPI-GsNpnGeRS6WONqR1qD94kvvACbfLwD8hdAzeYJBeT_xa0EVO1JkBjbrtRgzu6s42ACZ25YvrJzTEqHZWVIS8jsnRFSetwM3u-pXssgt3';

const GOOGLE_MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=Ingraham+Methodist+Church+MFF2%2BJVG+Hapur+Rd+Sector+11+Raj+Kunj+Raj+Nagar+Ghaziabad+Uttar+Pradesh+201002';

export async function generateStaticParams() {
  return eventsData.map((event) => ({
    slug: event.slug,
  }));
}

interface EventPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: EventPageProps) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return { title: 'Event Not Found' };

  const fullTitle = event.subtitle ? `${event.title} ${event.subtitle}` : event.title;
  return {
    title: `${fullTitle} | Ingraham Methodist Church`,
    description: event.shortDescription,
  };
}

/**
 * Splits longDescription into an optional opening Scripture blockquote
 * and the remaining editorial paragraphs without altering any text.
 */
function parseEditorialContent(longDescription: string) {
  const paragraphs = longDescription
    .split('\n\n')
    .map((p) => p.trim())
    .filter(Boolean);

  if (paragraphs.length === 0) {
    return { scripture: null as string | null, bodyParagraphs: [] as string[] };
  }

  const first = paragraphs[0];
  const looksLikeScripture =
    (first.startsWith('“') || first.startsWith('"')) &&
    (first.includes('—') || first.includes(' - '));

  if (looksLikeScripture) {
    return {
      scripture: first,
      bodyParagraphs: paragraphs.slice(1),
    };
  }

  return {
    scripture: null,
    bodyParagraphs: paragraphs,
  };
}

const HIGHLIGHT_REGEX =
  /(Rev\. Masih Lal|Wg\. Cdr\. P\. Jethro|Dr\. Vijay Benedict|Ingraham Shalom Methodist Church(?:, Ghaziabad)?|“[^”]+”|(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),\s+\d{1,2}(?:st|nd|rd|th)?\s+[A-Z][a-z]+\s+\d{4}|\d{1,2}:\d{2}\s?(?:AM|PM)(?:\s?IST)?)/g;

/** Highlights key dates, times, names, and quoted titles in deep burgundy semibold. */
function renderHighlightedText(text: string): React.ReactNode {
  const parts = text.split(HIGHLIGHT_REGEX);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <strong key={idx} className="font-semibold text-[#4B0715]">
        {part}
      </strong>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

/** Subtle holly & berry corner motif rendered only when event.theme === 'christmas'. */
function ChristmasCornerAccent({ position }: { position: 'top-left' | 'bottom-right' }) {
  const posClasses =
    position === 'top-left'
      ? '-top-2 -left-2 rotate-0'
      : '-bottom-2 -right-2 rotate-180';

  return (
    <svg
      viewBox="0 0 120 120"
      className={`pointer-events-none absolute w-24 h-24 md:w-28 md:h-28 z-20 drop-shadow-md ${posClasses}`}
      aria-hidden="true"
    >
      <path
        d="M8 12 C26 16, 44 10, 62 24 C46 32, 30 34, 16 26 Z"
        fill="#2F5233"
        stroke="#1E3822"
        strokeWidth="1"
      />
      <path
        d="M12 18 C16 38, 10 56, 24 72 C32 56, 34 38, 24 22 Z"
        fill="#3B6440"
        stroke="#1E3822"
        strokeWidth="1"
      />
      <path
        d="M22 22 C44 26, 56 42, 66 56 C48 54, 34 44, 22 22 Z"
        fill="#244428"
      />
      <circle cx="24" cy="24" r="5.5" fill="#9E1B24" />
      <circle cx="34" cy="29" r="4.8" fill="#B91C28" />
      <circle cx="26" cy="35" r="4.5" fill="#88131B" />
      <circle cx="22.5" cy="22.5" r="1.4" fill="#FCA5A5" opacity="0.7" />
      <circle cx="32.5" cy="27.5" r="1.2" fill="#FCA5A5" opacity="0.7" />
    </svg>
  );
}

export default async function EventDetailPage({ params }: EventPageProps) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  const fullTitle = event.subtitle ? `${event.title} ${event.subtitle}` : event.title;
  const isChristmas = event.theme === 'christmas';
  const heroBg = event.heroImage || event.image || DEFAULT_HERO_BG;
  const posterImages =
    event.gallery && event.gallery.length > 0
      ? event.gallery
      : event.image
        ? [event.image]
        : [];
  const { scripture, bodyParagraphs } = parseEditorialContent(event.longDescription);
  const footerTagline = event.tagline || event.subtitle;

  return (
    <div
      className="relative w-full min-h-screen bg-[#FAF3EA] text-[#332725]"
      style={{
        backgroundImage: "url('/paper_background.webp')",
        backgroundRepeat: 'repeat-y',
        backgroundSize: '100% auto',
        backgroundPosition: 'top center',
      }}
    >
      {/* ==========================================
          HERO SECTION
         ========================================== */}
      <section className="relative w-full -mt-[72px] pt-28 md:pt-36 pb-20 md:pb-24 min-h-[380px] md:min-h-[430px] flex flex-col justify-end">
        <div
          className="absolute inset-x-0 top-0 -bottom-24 md:-bottom-32 z-0 bg-[#310610] pointer-events-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, black 0%, black 52%, rgba(0,0,0,0.85) 68%, rgba(0,0,0,0.35) 84%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, black 0%, black 52%, rgba(0,0,0,0.85) 68%, rgba(0,0,0,0.35) 84%, transparent 100%)',
          }}
        >
          <div
            className="w-full h-full bg-cover bg-center opacity-75"
            style={{ backgroundImage: `url('${heroBg}')` }}
          />
          {/* Rich burgundy readability overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#310610]/95 via-[#4B0715]/75 to-[#310610]/40" />
        </div>

        <div className="relative z-10 w-full px-margin-mobile md:px-margin-desktop max-w-[1320px] mx-auto">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#310610]/70 backdrop-blur-sm border border-[#C9A45C]/35 text-[#EAD9C1] hover:text-[#FFF8EF] hover:border-[#C9A45C] text-xs font-medium tracking-wide transition-all mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#C9A45C]" />
            <span>Back to Events</span>
          </Link>

          <div className="max-w-3xl">
            <h1 className="font-playfair text-[34px] sm:text-[42px] md:text-[54px] leading-[1.08] font-semibold text-[#FFF8EF] tracking-tight drop-shadow-lg">
              {event.title}
            </h1>

            {event.subtitle && (
              <p className="font-playfair italic text-[22px] sm:text-[26px] md:text-[32px] leading-[1.2] text-[#C9A45C] mt-1.5 drop-shadow">
                {event.subtitle}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[#EAD9C1]">
              <span className="inline-flex items-center gap-2 font-medium">
                <Calendar className="w-4 h-4 text-[#C9A45C]" />
                <span>{event.date}</span>
              </span>

              <EventLivePill eventSlug={slug} />

              {event.status === 'past' && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#310610]/85 text-[#FFF8EF] border border-[#C9A45C]/40 text-[11px] font-mono uppercase tracking-wider">
                  Past Event
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          MAIN CONTENT COMPOSITION
         ========================================== */}
      <main className="relative z-20 w-full -mt-10 md:-mt-14 pb-20 md:pb-24 px-margin-mobile md:px-margin-desktop">
        <div className="max-w-[1320px] mx-auto">
          <EventLivePlayer initialLiveStatus={null} eventSlug={slug} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
            {/* LEFT / MAIN: Poster + Editorial Description Card */}
            <div className="lg:col-span-8">
              <div className="relative bg-[#FFF8EF] rounded-[28px] border border-[#EAD9C1] shadow-[0_20px_50px_rgba(49,6,16,0.12)] p-6 sm:p-8 md:p-10 overflow-hidden">
                {isChristmas && (
                  <>
                    <ChristmasCornerAccent position="top-left" />
                    <ChristmasCornerAccent position="bottom-right" />
                  </>
                )}

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-9 items-start">
                  {/* Left Column: Prominent Poster */}
                  <div className="md:col-span-5">
                    {posterImages.length > 0 ? (
                      <EventGalleryViewer
                        variant="poster"
                        images={posterImages}
                        eventTitle={fullTitle}
                      />
                    ) : (
                      <div className="aspect-[3/4] rounded-[20px] bg-gradient-to-br from-[#4B0715] to-[#310610] border border-[#C9A45C]/40 flex flex-col items-center justify-center p-6 text-center text-[#FFF8EF]">
                        <Calendar className="w-10 h-10 text-[#C9A45C] mb-3" />
                        <p className="font-playfair text-lg font-semibold">{fullTitle}</p>
                        <p className="text-xs text-[#EAD9C1] mt-1">{event.date}</p>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Editorial Event Description */}
                  <div className="md:col-span-7 flex flex-col">
                    <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-[#EAD9C1]/65 border border-[#C9A45C]/35 mb-4">
                      <span className="w-4 h-px bg-[#8C6D46]" />
                      <span className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6E4D1B]">
                        About This Event
                      </span>
                    </div>

                    <h2 className="font-playfair text-[28px] sm:text-[32px] md:text-[36px] leading-[1.15] font-bold text-[#4B0715] mb-5">
                      {event.editorialHeading || 'About This Gathering'}
                    </h2>

                    {event.isInfoPending ? (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-[#EAD9C1]/45 border border-[#C9A45C]/35 text-[#4B0715] text-sm font-medium">
                          Full information regarding this event will be published soon.
                        </div>
                        <p className="text-[15.5px] leading-[1.75] text-[#332725]">
                          {event.shortDescription}
                        </p>
                        {event.youtubeUrl && (
                          <div className="pt-2">
                            <a
                              href={event.youtubeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4B0715] hover:bg-[#310610] text-[#FFF8EF] text-sm font-semibold transition-colors"
                            >
                              <Video className="w-4 h-4 text-[#C9A45C]" />
                              <span>Watch Recording on YouTube</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-5">
                        {scripture && (
                          <blockquote className="pl-4 border-l-[3px] border-[#C9A45C] py-2 font-playfair italic text-[16px] leading-[1.75] text-[#3B0B14] bg-[#EAD9C1]/30 rounded-r-xl pr-4">
                            {scripture}
                          </blockquote>
                        )}

                        <div className="space-y-4 text-[15.5px] leading-[1.8] text-[#3B2E2B] text-pretty">
                          {bodyParagraphs.map((paragraph, idx) => {
                            if (paragraph.startsWith('Programme Details:')) {
                              const firstPeriodIdx = paragraph.indexOf('.');
                              const detailsText =
                                firstPeriodIdx !== -1
                                  ? paragraph.slice('Programme Details:'.length, firstPeriodIdx + 1).trim()
                                  : paragraph.slice('Programme Details:'.length).trim();
                              const restText =
                                firstPeriodIdx !== -1 ? paragraph.slice(firstPeriodIdx + 1).trim() : '';

                              return (
                                <React.Fragment key={idx}>
                                  <div className="rounded-xl bg-[#EAD9C1]/45 border-l-[3px] border-[#C9A45C] px-4 py-3">
                                    <span className="block font-mono text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#6E4D1B] mb-1">
                                      Programme Details
                                    </span>
                                    <p className="text-[15px] leading-[1.65] text-[#332725]">
                                      {renderHighlightedText(detailsText)}
                                    </p>
                                  </div>
                                  {restText && <p>{renderHighlightedText(restText)}</p>}
                                </React.Fragment>
                              );
                            }

                            if (paragraph.includes('Organized under the spiritual leadership')) {
                              return (
                                <div
                                  key={idx}
                                  className="rounded-xl bg-[#EAD9C1]/30 border border-[#EAD9C1] px-4 py-3.5 text-[14.5px] leading-[1.75] text-[#3B2E2B]"
                                >
                                  {renderHighlightedText(paragraph)}
                                </div>
                              );
                            }

                            return <p key={idx}>{renderHighlightedText(paragraph)}</p>;
                          })}
                        </div>
                      </div>
                    )}

                    {footerTagline && (
                      <div className="mt-7 pt-5 border-t border-[#EAD9C1] flex items-center justify-center gap-3 text-[#6E4D1B]">
                        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C9A45C]/45" />
                        <Music className="w-4 h-4 text-[#C9A45C] shrink-0" />
                        <span className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-center">
                          {footerTagline}
                        </span>
                        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C9A45C]/45" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDEBAR: Event Details + Warm Invitation + Watch CTA */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              {/* 1. Deep Burgundy Event Details Card */}
              <div
                className="rounded-[24px] p-6 sm:p-7 border border-[#EAD9C1]/35 shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),0_20px_50px_rgba(49,6,16,0.35)] text-[#FFF8EF]"
                style={{
                  background:
                    'radial-gradient(circle at 85% 12%, rgba(122, 16, 38, 0.72) 0%, #4B0715 42%, #310610 100%)',
                }}
              >
                <div className="mb-6">
                  <h3 className="font-playfair text-[25px] font-semibold text-[#FFF8EF] tracking-tight mb-3">
                    Event Details
                  </h3>
                  <div className="flex items-center">
                    <span className="w-10 h-[2px] bg-[#C9A45C] rounded-full" />
                    <span className="h-px flex-1 bg-[#C9A45C]/25" />
                  </div>
                </div>

                <ul className="space-y-5">
                  {/* Date */}
                  <li className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-full bg-[#FFF8EF]/[0.12] border border-[#FFF8EF]/15 flex items-center justify-center shrink-0 text-[#FFF8EF]">
                      <Calendar className="w-[18px] h-[18px]" strokeWidth={1.6} />
                    </div>
                    <div className="border-l border-[#C9A45C]/25 pl-4 py-0.5 min-w-0">
                      <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#C9A45C] font-semibold mb-0.5">
                        Date
                      </span>
                      <span className="text-[15px] font-semibold text-[#FFF8EF] block">
                        {event.date}
                      </span>
                    </div>
                  </li>

                  {/* Time */}
                  <li className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-full bg-[#FFF8EF]/[0.12] border border-[#FFF8EF]/15 flex items-center justify-center shrink-0 text-[#FFF8EF]">
                      <Clock className="w-[18px] h-[18px]" strokeWidth={1.6} />
                    </div>
                    <div className="border-l border-[#C9A45C]/25 pl-4 py-0.5 min-w-0">
                      <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#C9A45C] font-semibold mb-0.5">
                        Time
                      </span>
                      <span className="text-[15px] font-semibold text-[#FFF8EF] block">
                        {event.time}
                      </span>
                    </div>
                  </li>

                  {/* Location & Full Address */}
                  <li className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-[#FFF8EF]/[0.12] border border-[#FFF8EF]/15 flex items-center justify-center shrink-0 text-[#FFF8EF] mt-0.5">
                      <MapPin className="w-[18px] h-[18px]" strokeWidth={1.6} />
                    </div>
                    <div className="border-l border-[#C9A45C]/25 pl-4 py-0.5 min-w-0 flex-1">
                      <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#C9A45C] font-semibold mb-0.5">
                        Location
                      </span>
                      <p className="text-[15px] font-semibold text-[#FFF8EF] leading-snug">
                        Ingraham Methodist Church
                      </p>
                      <p className="text-[12.5px] leading-relaxed text-[#EAD9C1]/85 mt-1">
                        MFF2+JVG, Hapur Rd, Sector 11, Raj Kunj, Raj Nagar, Ghaziabad, Uttar Pradesh 201002
                      </p>
                    </div>
                  </li>
                </ul>

                <a
                  href={GOOGLE_MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2.5 py-3 px-5 rounded-full bg-gradient-to-r from-[#F5E6D0] via-[#FFF8EF] to-[#F5E6D0] hover:from-[#EAD9C1] hover:to-[#EAD9C1] text-[#310610] text-[13.5px] font-semibold shadow-[0_6px_18px_rgba(0,0,0,0.28)] border border-[#FFF8EF]/50 transition-all duration-200 active:scale-[0.98]"
                >
                  <Map className="w-4 h-4 text-[#C9A45C]" strokeWidth={1.8} />
                  <span>Get Directions on Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#4B0715]" strokeWidth={1.8} />
                </a>
              </div>

              {/* 2. Warm Invitation Card */}
              <div className="relative bg-[#EAD9C1]/75 rounded-[22px] p-5 sm:p-6 border border-[#C9A45C]/35 shadow-[0_10px_28px_rgba(49,6,16,0.08)] overflow-hidden">
                {/* Subtle Sanctuary Silhouette */}
                <svg
                  viewBox="0 0 120 120"
                  className="pointer-events-none absolute -right-2 bottom-0 w-24 h-24 text-[#4B0715]/10"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M60 8 L64 20 L64 34 L82 48 L82 116 L38 116 L38 48 L56 34 L56 20 Z M58 2 L62 2 L62 12 L58 12 Z M54 6 L66 6 L66 9 L54 9 Z" />
                </svg>

                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-2">
                    {event.status === 'past' ? (
                      <History className="w-4 h-4 text-[#4B0715]" />
                    ) : (
                      <Heart className="w-4 h-4 text-[#4B0715] fill-[#4B0715]/20" />
                    )}
                    <h4 className="font-playfair text-[18px] font-bold text-[#4B0715]">
                      {event.status === 'past' ? 'Event Concluded' : 'Warm Invitation'}
                    </h4>
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-[#332725]">
                    {event.status === 'past'
                      ? 'This event has concluded. You can revisit past messages, recordings, and highlights in our Sermon Archive!'
                      : 'We warmly invite you, your family, and friends to celebrate with us in person at our sanctuary, or tune in online!'}
                  </p>
                </div>
              </div>

              {/* 3. Prominent Watch Online / View Sermons CTA */}
              <Link
                href="/sermons"
                className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-full bg-[#4B0715] hover:bg-[#310610] text-[#FFF8EF] border border-[#C9A45C]/40 shadow-[0_12px_30px_rgba(75,7,21,0.28)] hover:shadow-[0_16px_36px_rgba(49,6,16,0.38)] transition-all duration-300 active:scale-[0.98] group"
              >
                <PlayCircle className="w-5 h-5 text-[#C9A45C] group-hover:scale-110 transition-transform" />
                <span className="font-semibold tracking-wide text-[15px]">
                  {event.status === 'past' ? 'Browse Sermon Archive' : 'Watch Online / View Sermons'}
                </span>
              </Link>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
