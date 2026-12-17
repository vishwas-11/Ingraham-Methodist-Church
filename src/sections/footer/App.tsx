'use client';

import React, { useEffect, useRef } from 'react';
import NextLink from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface FooterLinkItem {
  text: string;
  href: string;
  external?: boolean;
  note?: string;
}

interface FooterInfoBlock {
  eyebrow: string;
  value?: string;
  link?: FooterLinkItem;
  details?: string[];
}

interface FooterGroup {
  title: string;
  icon: 'compass' | 'calendar' | 'pin' | 'users';
  links?: FooterLinkItem[];
  blocks?: FooterInfoBlock[];
  actionLink?: FooterLinkItem;
}

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/Ingraham+Methodist+Church/@28.6740581,77.4496228,17z/data=!3m1!4b1!4m6!3m5!1s0x390cf1941ca224ed:0x80c0b9fb5f294587!8m2!3d28.6740581!4d77.4521977!16s%2Fg%2F1vr3bk5j?entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D';

const FOOTER_GROUPS: FooterGroup[] = [
  {
    title: 'Explore',
    icon: 'compass',
    links: [
      { text: 'Home', href: '/' },
      { text: 'About Us', href: '/about' },
      { text: 'Sermons', href: '/sermons' },
      { text: 'Ministries', href: '/ministries' },
      { text: 'Events', href: '/events' },
      { text: 'Give Online', href: '/contact#support-our-mission' },
      { text: 'Reach Us', href: '/contact' },
    ],
  },
  {
    title: 'Gatherings',
    icon: 'calendar',
    blocks: [
      {
        eyebrow: 'Sundays • 10:00 AM IST',
        link: { text: 'Sunday Divine Worship', href: '/events/sunday-divine-worship' },
      },
      {
        eyebrow: 'Saturdays • 7:00 PM IST',
        link: { text: 'AAGHAZ — MYF Evening', href: '/events/aaghaz-saturday-myf-worship' },
      },
    ],
    actionLink: { text: 'Watch Live & Archive →', href: '/sermons' },
  },
  {
    title: 'Visit Us',
    icon: 'pin',
    blocks: [
      {
        eyebrow: 'Sanctuary',
        value: 'Ingraham Methodist Church',
        details: ['MFF2+JVG, Hapur Rd, Sector 11, Raj Kunj, Raj Nagar, Ghaziabad, UP 201002'],
      },
    ],
    actionLink: {
      text: 'Open in Google Maps ↗',
      href: GOOGLE_MAPS_URL,
      external: true,
    },
  },
  {
    title: 'Leadership & Office',
    icon: 'users',
    blocks: [
      {
        eyebrow: 'Pastor Incharge',
        value: 'Rev. Masih Lal',
      },
      {
        eyebrow: 'Church Office Hours',
        details: ['Mon – Fri: 9:00 AM – 4:00 PM', 'Saturday: 9:00 AM – 12:00 PM'],
      },
    ],
    actionLink: {
      text: 'Contact & Prayer Request →',
      href: '/contact',
    },
  },
];

function AnimatedFooterLink({ link }: { link: FooterLinkItem }) {
  const line = useRef<HTMLElement>(null);

  const handleEnter = () => {
    if (!line.current) return;
    line.current.style.transformOrigin = 'left';
    line.current.style.transform = 'scaleX(1)';
  };

  const handleLeave = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (!line.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    line.current.style.transformOrigin = e.clientX - r.left < r.width / 2 ? 'left' : 'right';
    line.current.style.transform = 'scaleX(0)';
  };

  return (
    <span className="footer-link" onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      {link.external ? (
        <a href={link.href} target="_blank" rel="noopener noreferrer">
          {link.text}
        </a>
      ) : (
        <NextLink href={link.href}>{link.text}</NextLink>
      )}
      <i ref={line} />
    </span>
  );
}

function Wordmark() {
  return (
    <div className="wordmark-wrap" aria-hidden="true">
      <div className="wordmark">
        <div className="wordmark-lockup">
          {/* Exact Methodist Cross & Flame Logo Masked with Brushed Metallic Gold */}
          <div className="wordmark-emblem" />

          {/* Wordmark Typography (original 700 weight preserved) */}
          <svg
            className="wordmark-svg"
            viewBox="0 0 980 170"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="ingraham-metallic-text" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF0C7" stopOpacity="0.92" />
                <stop offset="40%" stopColor="#E6C594" stopOpacity="0.86" />
                <stop offset="100%" stopColor="#C7A566" stopOpacity="0.72" />
              </linearGradient>
            </defs>
            <text
              x="490"
              y="88"
              textAnchor="middle"
              dominantBaseline="central"
              fill="url(#ingraham-metallic-text)"
              style={{
                fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif',
                fontWeight: 700,
                fontSize: '124px',
                letterSpacing: '-0.02em',
              }}
            >
              Ingraham Shalom
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}

function HeadingLineIcon({ icon }: { icon: FooterGroup['icon'] }) {
  const common = {
    className: 'heading-icon',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  let svgEl: React.ReactNode;
  switch (icon) {
    case 'compass':
      svgEl = (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
        </svg>
      );
      break;
    case 'calendar':
      svgEl = (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18" />
        </svg>
      );
      break;
    case 'pin':
      svgEl = (
        <svg {...common}>
          <path d="M12 21s-6-5.6-6-10a6 6 0 1 1 12 0c0 4.4-6 10-6 10Z" />
          <circle cx="12" cy="11" r="2.2" />
        </svg>
      );
      break;
    case 'users':
      svgEl = (
        <svg {...common}>
          <path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20" />
          <circle cx="10" cy="8.5" r="3" />
          <path d="M20 20v-1.5a3 3 0 0 0-2.2-2.9M15.5 5.6a3 3 0 0 1 0 5.8" />
        </svg>
      );
      break;
  }

  return <span className="heading-icon-badge" aria-hidden="true">{svgEl}</span>;
}

export default function FooterSection() {
  const stageRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const backdrop = backdropRef.current;
    const footerEl = footerRef.current;
    if (!stage || !backdrop || !footerEl) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const clampProgress = gsap.utils.clamp(0, 1);

    const ctx = gsap.context(() => {
      gsap.set(footerEl, { opacity: 0.65, y: 14 });
      gsap.set(backdrop, { opacity: 0.85 });

      ScrollTrigger.create({
        trigger: stage,
        start: 'top 95%',
        end: 'top 50%',
        scrub: true,
        onUpdate: (self) => {
          const p = clampProgress(self.progress);
          gsap.set(footerEl, {
            opacity: gsap.utils.interpolate(0.65, 1, p),
            y: gsap.utils.interpolate(14, 0, p),
          });
          gsap.set(backdrop, {
            opacity: gsap.utils.interpolate(0.85, 1, p),
          });
        },
      });
    }, stage);

    return () => ctx.revert();
  }, []);

  return (
    <main className="footer-stage" ref={stageRef}>
      <div className="footer-backdrop" ref={backdropRef} aria-hidden="true" />
      <footer ref={footerRef}>
        <div className="footer-top">
          <NextLink className="brand" href="/" aria-label="Ingraham Shalom Methodist Church — Home">
            <span className="brand-emblem">
              <img src="/Methodist_logo (2).png" alt="Methodist Cross & Flame" />
            </span>
            <span className="brand-text">
              <span className="brand-title">Ingraham Shalom</span>
              <span className="brand-sub">Methodist Church</span>
            </span>
          </NextLink>

          <div className="socials">
            <a
              href="https://www.facebook.com/ingraham.methodist"
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.891h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@ingrahammethodistchurch"
              aria-label="YouTube"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="columns">
          {FOOTER_GROUPS.map((group) => (
            <div className="column" key={group.title}>
              <section className="link-group">
                <h3>
                  <HeadingLineIcon icon={group.icon} />
                  <span>{group.title}</span>
                </h3>
                {group.links && (
                  <ul>
                    {group.links.map((link) => (
                      <li key={link.text}>
                        <AnimatedFooterLink link={link} />
                      </li>
                    ))}
                  </ul>
                )}

                {group.blocks && (
                  <div className="info-stack">
                    {group.blocks.map((block) => (
                      <div className="info-block" key={block.eyebrow}>
                        <span className="info-eyebrow">{block.eyebrow}</span>
                        {block.value && <span className="info-value">{block.value}</span>}
                        {block.link && (
                          <span className="info-value">
                            <AnimatedFooterLink link={block.link} />
                          </span>
                        )}
                        {block.details?.map((detail) => (
                          <span className="info-detail" key={detail}>
                            {detail}
                          </span>
                        ))}
                      </div>
                    ))}
                    {group.actionLink && (
                      <div className="info-action">
                        <AnimatedFooterLink link={group.actionLink} />
                      </div>
                    )}
                  </div>
                )}
              </section>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Ingraham Shalom Methodist Church</p>
          <p className="footer-verse">
            <span className="footer-verse-quote">
              &ldquo;Welcome one another, just as Christ has welcomed you.&rdquo;
            </span>{' '}
            <span className="footer-verse-ref">&mdash; Romans 15:7</span>
          </p>
        </div>
      </footer>

      <Wordmark />
    </main>
  );
}
