import Image from "next/image";
import Link from "next/link";
import VideoScrollBackground from "@/components/VideoScrollBackground";
import Footer from "@/components/Footer";
import DailyVerseClient from "@/components/DailyVerseClient";
import LiveBadge from "@/components/LiveBadge";
import EventCard from "@/components/EventCard";
import { getHomepageEvents } from "@/data/events";
import UpcomingEventsCarousel from "@/components/UpcomingEventsCarousel";
async function getDailyVerse() {
  try {
    // Generate a date string based on IST (Asia/Kolkata) to force a new fetch at midnight IST
    const istDate = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
    const res = await fetch(`https://labs.bible.org/api/?passage=votd&type=json&_bust=${istDate}`, {
      next: { revalidate: 3600 }
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data[0];
  } catch (error) {
    return null;
  }
}

export default async function Home() {
  const dailyVerse = await getDailyVerse() || {
    bookname: "John",
    chapter: "1",
    verse: "5",
    text: "The light shines in the darkness, and the darkness has not overcome it."
  };

  return (
    <>
      {/* Background Canvas for GSAP Video Scroll */}
      <VideoScrollBackground />

      {/* Minimalist Hero Section */}
      <section className="relative w-full min-h-screen -mt-[72px] flex flex-col justify-center px-margin-mobile md:px-0 z-10">
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-[rgba(25,8,8,0.35)] pointer-events-none z-0"></div>

        {/* Left-Aligned Text Content */}
        <div 
          className="relative z-10 max-w-[540px] w-full mx-auto md:mx-0 md:ml-[110px] flex flex-col items-start text-left animate-fade-in-up mt-16 md:mt-20 px-4 md:px-0"
          suppressHydrationWarning
        >
          <div className="flex items-center gap-3 md:gap-4 mb-5 max-w-full opacity-95">
            <span className="w-[30px] md:w-[60px] shrink-0 h-px bg-gradient-to-l from-[#CDAA63] via-[#CDAA63]/50 to-transparent"></span>
            <span 
              className="font-label-md tracking-[0.25em] md:tracking-[0.3em] uppercase text-[12px] md:text-[14px] font-medium whitespace-nowrap bg-gradient-to-r from-[#CDAA63] via-[#F4E7D3] to-[#CDAA63] bg-clip-text text-transparent" 
              style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.6))' }}
            >
              Welcome Home
            </span>
            <span className="w-[30px] md:w-[60px] shrink-0 h-px bg-gradient-to-r from-[#CDAA63] via-[#CDAA63]/50 to-transparent"></span>
          </div>

          <h1 className="font-display-lg text-[48px] sm:text-[56px] md:text-[64px] lg:text-[72px] leading-[1.05] text-[#F4E7D3] mb-4 tracking-tight" style={{ textShadow: '0 2px 12px rgba(0,0,0,.22)' }}>
            Beyond <span className="font-playfair italic font-normal text-[#F4E7D3]/90">silence,</span><br /> we build <br className="hidden md:block" /><span className="font-playfair italic font-normal text-[#F4E7D3]/90">the eternal.</span>
          </h1>

          <div className="h-px w-full max-w-[400px] bg-[rgba(205,170,99,0.35)] mb-5"></div>

          {/* Daily Verse Section */}
          <DailyVerseClient initialVerse={dailyVerse} />

          <div className="flex flex-wrap items-center gap-4">
            <Link 
              href="/about" 
              className="group relative overflow-hidden bg-[#3B0B14] px-8 py-3.5 rounded-full transition-all duration-300 inline-flex items-center justify-center min-w-[160px] border border-[#5C1120]/60 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_4px_14px_rgba(0,0,0,0.3)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_6px_20px_rgba(0,0,0,0.4)] hover:border-[#731528]/80 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
            >
              {/* Subtle Depth Gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.07] to-transparent pointer-events-none rounded-full"></div>

              {/* Realistic Subtle Grain (No heavy contrast) */}
              <div 
                className="absolute inset-0 mix-blend-overlay opacity-[0.25] pointer-events-none rounded-full" 
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='1 0 0 0 0, 0 1 0 0 0, 0 0 1 0 0, 0 0 0 0.4 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }}
              ></div>
              
              {/* Text with Refined Gold Polish */}
              <div className="relative z-10 flex items-center justify-center gap-2.5">
                <span className="font-playfair font-bold tracking-[0.06em] text-[16px] bg-gradient-to-r from-[#E8D6C0] via-[#FFF8E6] to-[#E8D6C0] bg-[length:200%_auto] group-hover:bg-[position:100%_center] bg-clip-text text-transparent transition-all duration-700 ease-out drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
                  Discover
                </span>
                
                {/* Elegant Custom Arrow */}
                <svg className="w-[18px] h-[18px] text-[#F0D58C] drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] group-hover:translate-x-1 transition-transform duration-500 ease-out" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>
            </Link>
            <Link href="/sermons" className="bg-transparent border border-[rgba(205,170,99,0.35)] text-[#D9C7B3] px-8 py-3.5 rounded-full font-label-md text-[14px] hover:bg-[rgba(205,170,99,0.05)] transition-all duration-300 inline-flex items-center justify-center min-w-[160px]">
              <span className="material-symbols-outlined mr-2 text-[18px]">play_circle</span> Watch Sermons
            </Link>
          </div>

          {/* Brief Service Timings & Location Strip + External LiveBadge on Right */}
          <div className="mt-5 flex flex-wrap md:flex-nowrap items-center gap-3 md:w-max">
            <div className="inline-flex flex-wrap sm:flex-nowrap items-center gap-x-4 gap-y-1.5 px-4 py-2 rounded-2xl sm:rounded-full bg-[#190808]/70 backdrop-blur-md border border-[#CDAA63]/35 shadow-[0_6px_24px_rgba(0,0,0,0.45)] text-[12px] md:text-[13px] text-[#F4E7D3] font-medium">
              <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span className="material-symbols-outlined text-[16px] text-[#E5BF74]">schedule</span>
                <span>Sundays 10:00 AM IST</span>
              </div>
              <span className="hidden sm:inline text-[#CDAA63]/50" aria-hidden="true">&bull;</span>
              <a
                href="https://www.google.com/maps/place/Ingraham+Methodist+Church/@28.6740581,77.4496228,17z/data=!3m1!4b1!4m6!3m5!1s0x390cf1941ca224ed:0x80c0b9fb5f294587!8m2!3d28.6740581!4d77.4521977!16s%2Fg%2F1vr3bk5j?entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F4E7D3] hover:text-[#FFF8E6] transition-colors group whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[16px] text-[#E5BF74] group-hover:scale-105 transition-transform">location_on</span>
                <span className="underline decoration-[#CDAA63]/55 underline-offset-4 group-hover:decoration-[#FFF8E6]">
                  Hapur Rd, Raj Nagar, Ghaziabad
                </span>
              </a>
            </div>
            <LiveBadge />
          </div>
        </div>
      </section>

      {/* Demo Component 1: Upcoming Events */}
      <section className="relative w-full py-14 md:pt-20 md:pb-12 px-margin-mobile md:px-margin-desktop z-10">
        <div className="absolute inset-0 bg-[rgba(25,8,8,0.35)] pointer-events-none z-0"></div>
        <div 
          className="max-w-[1200px] mx-auto reveal-on-scroll relative z-10"
          suppressHydrationWarning
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 md:mb-7 gap-4">
            <div>
              <h2 className="font-display-lg text-[30px] md:text-[42px] font-bold text-[#F4E7D3] leading-tight" style={{ textShadow: '0 2px 16px rgba(0,0,0,0.8)' }}>
                Church <span className="font-playfair italic font-semibold text-[#F4E7D3]">Events</span>
              </h2>
              <p 
                className="font-body-md text-[#F4E7D3] font-medium text-[14px] md:text-[15px] mt-2 max-w-xl animate-smooth-render" 
                style={{ textShadow: '0 2px 16px rgba(0,0,0,0.85)' }}
                suppressHydrationWarning
              >
                Join us in our current and upcoming gatherings. Experience deep fellowship, spiritual growth, and vibrant community.
              </p>
            </div>
            <Link 
              href="/events" 
              className="group inline-flex items-center gap-2.5 font-label-md text-[16px] md:text-[18px] font-bold text-[#CDAA63] border-b border-[#CDAA63]/40 hover:border-[#FBF5B7] pb-1 shrink-0 transition-all duration-300"
              style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.75))' }}
            >
              <span className="group-hover:bg-gradient-to-r group-hover:from-[#E5BF74] group-hover:via-[#FFF8E6] group-hover:to-[#CDAA63] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-500">
                Browse all events
              </span>
              <span className="material-symbols-outlined text-[18px] text-[#CDAA63] group-hover:text-[#FFF8E6] group-hover:translate-x-1 transition-all duration-300">
                arrow_forward
              </span>
            </Link>
          </div>

          <UpcomingEventsCarousel events={getHomepageEvents()} />
        </div>
      </section>

      {/* Website Navigation Features Section */}
      <section className="relative w-full py-14 md:py-20 px-margin-mobile md:px-margin-desktop z-10 border-t border-[#CDAA63]/10 overflow-hidden">
        <div className="absolute inset-0 bg-[rgba(15,5,5,0.7)] pointer-events-none z-0"></div>
        <div className="max-w-[1400px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column: Sticky Typography */}
            <div 
              className="lg:col-span-5 lg:sticky top-28 lg:pr-10 reveal-on-scroll"
              suppressHydrationWarning
            >
              <div className="inline-flex items-center gap-3 mb-5">
                <span className="w-12 h-px bg-gradient-to-r from-[#CDAA63] to-transparent"></span>
                <span className="font-label-md tracking-[0.2em] uppercase text-[11px] text-[#CDAA63]">Digital Campus</span>
              </div>
              <h2 className="font-display-lg text-[36px] md:text-[48px] lg:text-[60px] text-[#F4E7D3] leading-[1.05] drop-shadow-sm mb-5 tracking-tight" style={{ textShadow: '0 2px 24px rgba(0,0,0,.4)' }}>
                Explore <br />
                <span className="font-playfair italic font-normal text-[#CDAA63]">Ingraham</span>
              </h2>
              <p className="font-body-md text-[#D9C7B3] text-[15px] md:text-[16px] leading-relaxed max-w-md mb-6 lg:mb-0 opacity-90">
                Navigate through our digital home to listen to past messages, connect deeply with our community, and explore the rich history that grounds us.
              </p>
            </div>

            {/* Right Column: Double-Bezel Cards */}
            <div className="lg:col-span-7 flex flex-col gap-3.5 md:gap-4 reveal-stagger-parent">
              {[
                { title: "Sermons & Messages", desc: "Listen to past teachings and find spiritual nourishment for your daily walk.", href: "/sermons", number: "01" },
                { title: "Ministries & Small Groups", desc: "Connect with others, grow in faith, and serve the community together.", href: "/ministries", number: "02" },
                { title: "About Us & Our History", desc: "Learn about our roots, our beliefs, and the vision that guides us forward.", href: "/about", number: "03" }
              ].map((item, i) => (
                <Link 
                  key={i} 
                  href={item.href}
                  className="group block reveal-stagger-child"
                  suppressHydrationWarning
                >
                  {/* Outer Shell (Double-Bezel) */}
                  <div className="p-1.5 rounded-[2rem] bg-white/[0.02] border border-white/5 ring-1 ring-black/20 hover:bg-white/[0.04] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]">
                    
                    {/* Inner Core */}
                    <div className="relative rounded-[calc(2rem-6px)] bg-[rgba(10,3,3,0.6)] backdrop-blur-xl px-6 py-5 md:px-8 md:py-5 overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.08),0_8px_32px_rgba(0,0,0,0.3)] border border-white/[0.03]">
                      
                      {/* Inner ambient glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#CDAA63]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 ease-out pointer-events-none"></div>

                      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
                        
                        {/* Text Content */}
                        <div className="flex-grow">
                          <div className="text-[#CDAA63]/40 font-label-md text-[12px] tracking-[0.2em] mb-1.5 group-hover:text-[#CDAA63]/80 transition-colors duration-500">
                            {item.number}
                          </div>
                          <h3 className="font-display-lg text-[22px] md:text-[28px] text-[#F4E7D3] mb-1.5 group-hover:text-white transition-colors duration-500">
                            {item.title}
                          </h3>
                          <p className="font-body-md text-[#D9C7B3] text-[14px] md:text-[15px] leading-relaxed max-w-md opacity-80 group-hover:opacity-100 transition-opacity duration-500">
                            {item.desc}
                          </p>
                        </div>

                        {/* Button-in-Button */}
                        <div className="shrink-0 self-start md:self-center">
                          <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center group-hover:bg-[#CDAA63] group-hover:border-[#CDAA63] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
                            <span className="material-symbols-outlined text-[#F4E7D3] group-hover:text-[#190808] group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] text-[20px]">
                              arrow_outward
                            </span>
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
