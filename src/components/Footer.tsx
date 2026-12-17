'use client';

import dynamic from 'next/dynamic';
import '@/sections/footer/style.css';

const FooterSection = dynamic(() => import('@/sections/footer/App'), {
  ssr: false,
});

export default function Footer() {
  return (
    <div className="footer-root">
      <FooterSection />
    </div>
  );
}
