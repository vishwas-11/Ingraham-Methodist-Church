import { getISTDateParts } from '@/utils/live-schedule';

export type EventStatus = 'upcoming' | 'live' | 'past';
export type EventTheme = 'christmas' | 'default';

export interface ChurchEvent {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  editorialHeading?: string;
  tagline?: string;
  heroImage?: string;
  theme?: EventTheme;
  date: string;
  time: string;
  location: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  status: EventStatus;
  eventDate?: string;
  eventStartTime?: string; // Optional start time in 24h format (HH:mm) in Asia/Kolkata
  eventEndTime?: string; // Optional end time in 24h format (HH:mm) in Asia/Kolkata
  isRecurring?: boolean;
  gallery?: string[];
  youtubeUrl?: string;
  isInfoPending?: boolean;
}

export const eventsData: ChurchEvent[] = [
  {
    id: 'christmas-cantata-service-2026',
    slug: 'christmas-cantata-service-2026',
    title: 'Christmas Cantata Service:',
    subtitle: 'A Musical Celebration of Christmas',
    editorialHeading: 'Experience the True Spirit of Christmas',
    tagline: 'A Musical Celebration of Christmas',
    heroImage: '/images/events/christmas-cantata-hero.webp',
    theme: 'christmas',
    date: 'Friday, December 18, 2026',
    eventDate: '2026-12-18',
    eventStartTime: '18:00', // 6:00 PM IST
    eventEndTime: '21:30', // 9:30 PM IST
    time: '6:00 PM',
    location: 'Ingraham Shalom Methodist Church, Hapur Road, Sector 11, Raj Kunj, Raj Nagar, Ghaziabad, Uttar Pradesh 201002',
    shortDescription: 'Join us tonight at 6:00 PM for our special Christmas Cantata Service — "A Musical Celebration of Christmas" featuring carols, songs, and worship.',
    longDescription: '“Do not be afraid. I bring you good news that will cause great joy for all the people. Today in the town of David a Savior has been born to you; he is the Messiah, the Lord... Glory to God in the highest heaven, and on earth peace to those on whom his favor rests.” — Luke 2:10–14 (NIV)\n\nDear Beloved Church Members, greetings in the precious name of our Lord and Saviour Jesus Christ! With great joy and gratitude to God, we cordially invite all our beloved church members, families, and friends to attend our special Christmas Cantata Service — “A Musical Celebration of Christmas.”\n\nChristmas reminds us of God’s greatest gift to humanity, our Lord Jesus Christ. Through beautiful Christmas carols, songs, and musical presentations, we will come together to celebrate the birth of our Saviour and glorify His holy name.\n\nProgramme Details: Friday, 18th December 2026 at 6:00 PM at Ingraham Shalom Methodist Church, Ghaziabad. We warmly encourage every church member to attend this special evening with your family and friends—your gracious presence and participation will make this celebration even more joyful and meaningful.\n\nCome, let us celebrate the birth of Jesus Christ through music, praise, and worship, with hearts full of thanksgiving and joy. Organized under the spiritual leadership of Rev. Masih Lal (Priest In-Charge & District Superintendent, Ingraham Shalom Methodist Church) and Wg. Cdr. P. Jethro (Director, Ingraham Institute, Ghaziabad). Looking forward to seeing you all with prayer and blessings.',
    image: '/events/images/cantata_2026.jpeg',
    status: 'upcoming',
    gallery: [
      '/events/images/cantata_2026.jpeg'
    ]
  },
  {
    id: 'shubh-sandesh-worship-his-majesty-dr-vijay-benedict-2026',
    slug: 'shubh-sandesh-worship-his-majesty',
    title: 'Shubh Sandesh & Worship His Majesty: Convention & Music Concert feat. Dr. Vijay Benedict',
    date: 'Tuesday, November 3, 2026',
    eventDate: '2026-11-03',
    eventStartTime: '17:30', // 5:30 PM IST (event start)
    eventEndTime: '22:30', // 10:30 PM IST (concert conclusion)
    time: '5:30 PM',
    location: 'Ingraham Shalom Methodist Church, Hapur Road, Sector 11, Raj Kunj, Raj Nagar, Ghaziabad, Uttar Pradesh 201002',
    shortDescription: 'Join us at Ingraham Shalom Methodist Church for the "Shubh Sandesh & Worship His Majesty" Convention & Music Concert, featuring renowned gospel singer and former Bollywood playback artist Dr. Vijay Benedict in an evening of uplifting praise and worship.',
    longDescription: '“O come, let us worship and bow down: let us kneel before the LORD our maker.” — Psalm 95:6 (KJV)\n\nIngraham Shalom Methodist Church and New Covenant warmly invite our congregation and community to "Shubh Sandesh & Worship His Majesty"—an extraordinary spiritual convention and gospel music concert dedicated to lifting up the Name of God and renewing our hearts in faith.\n\nWe are blessed to welcome special guest Dr. Vijay Benedict, a celebrated Gospel music singer from Mumbai. Formerly a prominent Bollywood playback singer who rose to fame with iconic hits such as "I Am a Disco Dancer" and contributed to dozens of classic Indian film soundtracks, Dr. Benedict experienced a profound spiritual calling and rededicated his life and vocal talents entirely to the service of Jesus Christ. Today, as one of India’s most revered Christian devotional artists with timeless worship albums like "Yeshu Tu Hai Mahan", Dr. Benedict travels the world inspiring congregations through music, faith, and testimony.\n\nDr. Benedict visits Ingraham Shalom Methodist Church to motivate believers of all ages, lead our church family into a vibrant and soul-stirring worship experience, and usher us into a sacred space of heartfelt thanksgiving, adoration, and divine presence.\n\nOrganized under the spiritual leadership and guidance of Rev. Masih Lal (Priest In-Charge & District Superintendent, Ingraham Shalom Methodist Church) and Wg. Cdr. P. Jethro (Director, Ingraham Institute, Ghaziabad). We look forward to gathering together for this unforgettable evening of worship and fellowship.',
    image: '/events/images/VB.jpeg',
    status: 'upcoming',
    gallery: [
      '/events/images/VB.jpeg'
    ]
  },
  {
    id: 'celebrating-80th-independence-day-2026',
    slug: 'celebrating-80th-independence-day',
    title: 'Celebrating 80th Independence Day',
    date: 'Sunday, August 16, 2026',
    eventDate: '2026-08-16',
    time: '9:00 AM',
    location: 'Ingraham Methodist Church, MFF2+JVG, Hapur Rd, Sector 11, Raj Kunj, Raj Nagar, Ghaziabad, Uttar Pradesh 201002',
    shortDescription: 'Join us as we celebrate India’s 80th Independence Day with heartfelt thanksgiving, honoring national freedom and the ultimate spiritual liberty we inherit in Christ.',
    longDescription: 'As our nation marks 80 years of independence, Ingraham Methodist Church invites our congregation and community to gather in gratitude and joy. Scripture reminds us in Galatians 5:1, "It is for freedom that Christ has set us free," and in 2 Corinthians 3:17, "Where the Spirit of the Lord is, there is freedom." True independence is a precious gift—one that calls us to love our neighbors, serve our nation with righteousness, and walk in unity. Join us this Sunday, 16th August, for an uplifting service of worship, patriotic praise, heartfelt prayer for our nation, and warm fellowship as one family in Christ.',
    image: '/independence_day_2026.jpeg',
    status: 'upcoming',
    gallery: [
      '/independence_day_2026.jpeg'
    ]
  },
  {
    id: 'sunday-divine-worship',
    slug: 'sunday-divine-worship',
    title: 'Sunday Divine Worship Service',
    date: 'Every Sunday',
    time: '10:00 AM',
    location: 'Main Sanctuary, Ingraham Methodist Church, Ghaziabad',
    shortDescription: 'A time-honored rhythm of worship, prayer, and word. Join us each Sunday at 10:00 AM as we gather in faith and warm fellowship.',
    longDescription: 'Our Sunday Service is the heart of our community life. It is a time when we gather together to lift our voices in worship, hear the reading and preaching of the Word, and find peace in our sanctuary. Whether you are a lifelong Methodist or exploring faith for the first time, you are welcome here.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1_pjniqL-arApjXUBGHweyH7WHsNExebhQoD7MOS_Nldvop6GkwrgAc_Pu7mubOzoJbCD4cO4WEiTy7GEDCj2MI0QnszfKIFob88S_zDE2qz6h7xj0PfNOoSQET75KGICTCSEBkOMuPI-GsNpnGeRS6WONqR1qD94kvvACbfLwD8hdAzeYJBeT_xa0EVO1JkBjbrtRgzu6s42ACZ25YvrJzTEqHZWVIS8jsnRFSetwM3u-pXssgt3',
    status: 'upcoming',
    isRecurring: true
  },
  {
    id: 'aaghaz-saturday-myf-worship',
    slug: 'aaghaz-saturday-myf-worship',
    title: 'AAGHAZ - MYF Evening Worship & Testimonies',
    date: 'Every Saturday',
    time: '7:00 PM',
    location: 'Fellowship Hall & Sanctuary, Ingraham Methodist Church, Ghaziabad',
    shortDescription: 'Meaning "A New Beginning", AAGHAZ is organized every Saturday evening at 7:00 PM by the MYF team—a heartfelt worship night to praise God, celebrate new life in Christ (2 Cor 5:17), and share inspiring testimonies of His grace.',
    longDescription: 'AAGHAZ (meaning "A New Beginning") is a vibrant weekly worship movement organized every Saturday evening at 7:00 PM by the Methodist Youth Fellowship (MYF) team at Ingraham Methodist Church. Scripture proclaims in 2 Corinthians 5:17, "If anyone is in Christ, the new creation has come: The old has gone, the new is here!" AAGHAZ is a sacred space where young adults, families, and believers gather to embrace a fresh start in God\'s presence, worship the Lord with all their hearts, lift songs of praise, and share powerful personal testimonies of His unmerited grace, transformation, and faithfulness. Whether you seek spiritual renewal, a new beginning in your walk with God, or warm Christian fellowship, AAGHAZ warmly invites you to join us.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCV-UE0krJrh54dNNb42Z22zFUo4D2GilN7qkEHwsM-Eba9EMtTtkkdiw5W59rBuT3yd_4mOnE5K5rQA8Q25KYtd9vfbaFtBbUoQvuZRhrhceVXQaXpgCV9vPLvaoPS61XjoeeDud1UyxrjOdK10zlfsDZXlYx-KLI42RBVwfN8HMaWmoDg1eoil3Q-r1_zcD-yXC4Xe0IpeJugrtJiZ0harRojlT8LEFkHf30nYXRkLPY0OXvp6hO8',
    status: 'upcoming',
    isRecurring: true
  },
  {
    id: '3',
    slug: 'christmas-nativity-play-2025',
    title: 'Christmas Nativity Play - Ingraham Methodist Church, Ghaziabad',
    date: 'December 28, 2025',
    time: 'Special Service',
    location: 'Ingraham Methodist Church Sanctuary, Ghaziabad',
    shortDescription: 'A special Christmas Nativity Play presentation by Ingraham Methodist Church, Ghaziabad celebrating the birth of Jesus Christ.',
    longDescription: 'Full information regarding this event will be published soon.',
    image: 'https://img.youtube.com/vi/rpkZTkKgxIY/hqdefault.jpg',
    status: 'past',
    youtubeUrl: 'https://www.youtube.com/watch?v=rpkZTkKgxIY',
    isInfoPending: true
  },
  {
    id: '4',
    slug: 'cantata-service-2025',
    title: 'Ingraham methodist church ( Cantata Service) 2025',
    date: 'December 17, 2025',
    time: 'Cantata Service',
    location: 'Ingraham Methodist Church Sanctuary, Ghaziabad',
    shortDescription: 'Annual Cantata Service 2025 filled with musical worship, choir performances, and praises at Ingraham Methodist Church.',
    longDescription: 'Full information regarding this event will be published soon.',
    image: 'https://img.youtube.com/vi/Y0PkEdIJ4rs/hqdefault.jpg',
    status: 'past',
    youtubeUrl: 'https://www.youtube.com/watch?v=Y0PkEdIJ4rs',
    isInfoPending: true
  },
  {
    id: '5',
    slug: 'easter-play-2025',
    title: 'Easter Play 2025 by Worship Team | IMC Ghaziabad | Jesus resurrection',
    date: 'April 20, 2025',
    time: 'Easter Service',
    location: 'Ingraham Methodist Church, Ghaziabad',
    shortDescription: 'Easter Play 2025 presented by the Worship Team at IMC Ghaziabad celebrating Jesus Christ’s resurrection.',
    longDescription: 'Full information regarding this event will be published soon.',
    image: 'https://img.youtube.com/vi/5sgD1SsmAEw/hqdefault.jpg',
    status: 'past',
    youtubeUrl: 'https://www.youtube.com/watch?v=5sgD1SsmAEw',
    isInfoPending: true
  }
];

export function getNextSundayDateString(): string {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
  const daysUntilSunday = (7 - dayOfWeek) % 7;
  
  const targetDate = new Date(now.getTime() + daysUntilSunday * 24 * 60 * 60 * 1000);
  
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  };
  
  return targetDate.toLocaleDateString('en-US', options);
}

export function getNextSaturdayDateString(): string {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
  const daysUntilSaturday = (6 - dayOfWeek + 7) % 7;
  
  const targetDate = new Date(now.getTime() + daysUntilSaturday * 24 * 60 * 60 * 1000);
  
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  };
  
  return targetDate.toLocaleDateString('en-US', options);
}

export function getResolvedEvent(event: ChurchEvent): ChurchEvent {
  const resolvedStatus = getResolvedEventStatus(event);
  const updatedEvent: ChurchEvent = {
    ...event,
    status: resolvedStatus,
  };

  if (event.isRecurring && event.slug === 'sunday-divine-worship') {
    updatedEvent.date = getNextSundayDateString();
  } else if (event.isRecurring && event.slug === 'aaghaz-saturday-myf-worship') {
    updatedEvent.date = getNextSaturdayDateString();
  }

  return updatedEvent;
}

function parseTimeToMinutes(timeStr: string): number {
  const [h, m] = timeStr.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

export function getResolvedEventStatus(event: ChurchEvent): EventStatus {
  const { dateStr: today, totalMinutes: currentMinutes } = getISTDateParts();

  // Recurring events stay 'upcoming'; live state is driven solely by confirmed YouTube streams
  if (event.isRecurring) {
    return 'upcoming';
  }

  if (event.eventDate) {
    if (today > event.eventDate) {
      return 'past';
    } else if (today === event.eventDate) {
      const endTotalMin = event.eventEndTime
        ? parseTimeToMinutes(event.eventEndTime)
        : 23 * 60 + 59;

      if (currentMinutes >= endTotalMin) {
        return 'past';
      }
      return 'upcoming';
    } else {
      return 'upcoming';
    }
  }

  return event.status;
}

export function getEventBySlug(slug: string): ChurchEvent | undefined {
  const event = eventsData.find(e => e.slug === slug);
  return event ? getResolvedEvent(event) : undefined;
}

export function getUpcomingEvents(): ChurchEvent[] {
  const events = eventsData
    .filter(event => {
      const s = getResolvedEventStatus(event);
      return s === 'upcoming' || s === 'live';
    })
    .map(getResolvedEvent);

  // Live events take highest priority at the front
  return events.sort((a, b) => {
    if (a.status === 'live' && b.status !== 'live') return -1;
    if (b.status === 'live' && a.status !== 'live') return 1;
    return 0;
  });
}

export function getPastEvents(): ChurchEvent[] {
  return eventsData
    .filter(event => getResolvedEventStatus(event) === 'past')
    .map(getResolvedEvent);
}

export function getHomepageEvents(): ChurchEvent[] {
  const upcoming = getUpcomingEvents();
  const past = getPastEvents();
  return [...upcoming, ...past];
}




