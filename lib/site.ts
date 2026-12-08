// Single source of truth for site content. Facts only — no invented claims.

export const SITE = {
  name: 'Mourish Antony C',
  role: 'Freelance Web & AI Developer',
  location: 'Coimbatore, India',
  url: 'https://mourish-freelance.vercel.app', // update after deploying
  email: 'mourishantonyc@gmail.com',
  whatsapp: '916381032833',
  whatsappDisplay: '+91 63810 32833',
  whatsappText: "Hi Mourish, I found your website and I'd like to discuss a project.",
}

export const LINKS = {
  github: 'https://github.com/mourishantony',
  linkedin: 'https://www.linkedin.com/in/mourishantonyc/',
  portfolio: 'https://mourishantonyc.vercel.app',
  email: `mailto:${SITE.email}`,
  whatsapp: `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappText)}`,
}

export const HIGHLIGHTS = [
  { value: 'SIH 2025', label: 'Smart India Hackathon winner' },
  { value: '5×', label: 'First-place wins' },
  { value: '1 live', label: 'Client site in production' },
]

export const ABOUT = [
  "I'm a B.Tech Artificial Intelligence & Data Science student at KGiSL Institute of Technology, Coimbatore, and a backend & AI developer. I build complete products: the website people see, the backend and database behind it, and the admin tools the business uses every day.",
  'My team won the Smart India Hackathon 2025 Grand Finale, and I have five first-place wins in hackathons and project competitions. For clients, that means clean architecture, honest timelines and code that stays easy to maintain after launch.',
]

export const SERVICES = [
  {
    icon: 'globe',
    title: 'Business websites',
    desc: 'Fast, mobile-first websites that rank on Google and turn visitors into calls, WhatsApp chats and enquiries.',
    points: ['Next.js + Tailwind CSS', 'SEO, schema & sitemaps', 'Booking / enquiry forms'],
  },
  {
    icon: 'layout',
    title: 'Web apps & admin panels',
    desc: 'Custom dashboards so you can update prices, content and photos and manage leads yourself, without a developer.',
    points: ['Secure login & roles', 'Content & lead management', 'Database design'],
  },
  {
    icon: 'sparkles',
    title: 'AI integrations',
    desc: 'Practical AI added to your product: chatbots over your own documents, automation and computer vision.',
    points: ['LLM chatbots & RAG', 'Computer vision (YOLO, OpenCV)', 'Workflow automation'],
  },
  {
    icon: 'server',
    title: 'Backend & APIs',
    desc: 'Reliable REST APIs and databases for web and mobile apps, deployed and monitored on the cloud.',
    points: ['FastAPI, Flask, Node.js', 'PostgreSQL, MySQL, MongoDB', 'Docker & cloud deployment'],
  },
] as const

export const CASE_STUDY = {
  client: 'GK Tours & Travels',
  location: 'Coimbatore & Mettupalayam',
  url: 'https://gktourandtravels.com/',
  domain: 'gktourandtravels.com',
  summary:
    'A complete website and admin panel for a cab & travel business offering local cabs, outstation trips, airport transfers, corporate travel and South India tour packages.',
  challenge: [
    'Customers had no single place to see vehicles, tariffs and tour packages before calling.',
    'The business needed bookings and enquiries to arrive in one organised place, with WhatsApp and phone as first-class options.',
    'The owner had to be able to change fares, tours, offers and photos without a developer.',
  ],
  built: [
    'A fast public website with published fares for every vehicle, from sedans to 14-seat tempo travellers.',
    'Tour pages for 1- to 9-day South India trips and temple tours, each with its own per-vehicle fare table.',
    'A hidden, secure admin panel to manage vehicles, tariffs, tours, offers, gallery, FAQs, testimonials and incoming booking requests.',
  ],
  features: [
    { title: 'Online booking requests', desc: 'Trip type, pickup, date, vehicle and passengers, validated on client and server, delivered to an admin inbox with status tracking.' },
    { title: 'Click-to-call & WhatsApp', desc: 'Prefilled WhatsApp messages and call buttons on every page, plus a sticky contact bar on mobile.' },
    { title: 'Fleet & tariff explorer', desc: 'Compare local, outstation (day / km) and airport fares, filtered by seat count.' },
    { title: 'Tour packages', desc: 'Category and route pages with highlights, inclusions and per-vehicle pricing.' },
    { title: 'SEO built in', desc: 'Statically generated pages, sitemap, robots, Open Graph images and schema.org TravelAgency + FAQ markup.' },
    { title: 'Secure admin', desc: 'Secret admin URL, hashed passwords and sessions, login rate-limiting and safe image uploads.' },
  ],
  stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'SQLite / libSQL', 'Drizzle ORM', 'Zod', 'Cloudflare'],
  stats: [
    { value: '148', label: 'Pages generated at build' },
    { value: '15', label: 'Vehicles with live tariffs' },
    { value: '24/7', label: 'Booking requests' },
  ],
  shots: [
    { src: '/work/gk-home.webp', alt: 'GK Tours & Travels homepage with fares at a glance', label: 'Home' },
    { src: '/work/gk-fleet.webp', alt: 'Fleet and tariff page comparing cab rates', label: 'Fleet & tariff' },
    { src: '/work/gk-tours.webp', alt: 'Tour packages page', label: 'Tours' },
    { src: '/work/gk-book.webp', alt: 'Online booking request form', label: 'Booking' },
  ],
}

export const PROCESS = [
  { title: 'Discuss', desc: 'A quick call or chat about your business, goals and budget.' },
  { title: 'Plan & quote', desc: 'A clear scope, timeline and fixed quote before any work starts.' },
  { title: 'Build & review', desc: 'Regular previews on a live link so you can give feedback early.' },
  { title: 'Launch & support', desc: 'Domain, hosting and handover, with help after launch.' },
]
