export const SITE = {
  name: "DevFest Bandung 2026",
  seoTitle: "DevFest Bandung 2026 — Tech Meets Human",
  seoDescription:
    "One day to build, learn, breathe, and connect. DevFest Bandung 2026 brings 600 developers, students, founders, and tech enthusiasts together on 19 December 2026 at El Hotel Bandung.",
  dateLong: "Saturday, 19 December 2026",
  dateMedium: "Saturday, December 19, 2026",
  dateShort: "Sat, 19 Dec 2026",
  time: "08:00–16:00 WIB",
  venue: "El Hotel Bandung",
  capacity: "600",
} as const;

export const LINKS = {
  register: "https://gdgbandung.com/devfest2026",
  sponsorship: "https://gdgbandung.com/devfest-sponsorship",
  connect: "https://connect.gdgbandung.com",
  maps: "https://share.google/eLtj4R1naoi7zoFjO",
  mapsEmbed: "https://maps.google.com/maps?q=%C3%A9L%20Hotel%20Bandung%2C%20Jl.%20Merdeka%20No.%202%2C%20Bandung&z=16&output=embed",
  brandGuidelines: "https://gdgbandung.com/brand-guidelines",
  codeOfConduct: "https://gdgbandung.com/code-of-conduct",
  terms: "https://gdgbandung.com/terms-and-conditions",
} as const;

export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Speakers", href: "/speakers" },
  { name: "Sponsor", href: "/sponsor" },
  { name: "Venue", href: "/venue" },
  { name: "FAQ", href: "/faq" },
] as const;

export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/gdgbdg",
  instagram: "https://www.instagram.com/gdg_bandung/",
  linkedin: "https://www.linkedin.com/company/gdg-bandung",
  telegram: "https://t.me/gdgbandung",
  x: "https://x.com/gdgbandung",
  youtube: "https://www.youtube.com/@gdgbandung",
} as const;

export const IMAGES = {
  logoDevfest: "/images/2026/logo-devfest.webp",
  logoGdgFooter: "/images/2026/logo-gdg-bandung-footer.webp",
  ogImage: "/images/2026/og-image.jpg",
} as const;

export type Photo = { src: string; width: number; height: number };

const photo = (name: string, width: number, height: number): Photo => ({ src: `/images/2026/${name}.webp`, width, height });

// Every photo ships 480w, 800w and 1200w variants next to the full-size (1600w) file.
export const srcset = ({ src, width }: Photo) =>
  [480, 800, 1200].map((w) => `${src.replace(/\.webp$/, `-${w}.webp`)} ${w}w`).concat(`${src} ${width}w`).join(", ");

export const PHOTOS = {
  heroGroup: photo("hero-group-2025", 1600, 900),
  gdgSignGroup: photo("gdg-sign-group", 1600, 983),
  handsRaised: photo("hands-raised", 1600, 1067),
  hackathonLaptopTeam: photo("hackathon-laptop-team", 1600, 1067),
  tableWave: photo("table-wave", 1600, 1067),
  hackathonTables: photo("hackathon-tables", 1600, 900),
  boothPhones: photo("booth-phones", 1600, 1067),
  audienceQuestion: photo("audience-question", 1600, 900),
  mainStageSpeaker: photo("main-stage-speaker", 1600, 900),
} as const;

export const SPONSOR_LOGOS = {
  // SVG: the Diamond tile renders this logo far wider than any raster we have, so a bitmap blurs.
  googleForDevelopers: { src: "/images/2026/sponsor-google-for-developers.svg", width: 243, height: 24 },
  bhisa: photo("sponsor-bhisa", 1148, 417),
  mayar: photo("sponsor-mayar", 1188, 372),
  wpuCourse: photo("sponsor-wpu-course", 757, 258),
  brodo: photo("sponsor-brodo", 1038, 319),
  jetbrains: photo("sponsor-jetbrains", 1192, 256),
  sessionize: photo("sponsor-sessionize", 1179, 216),
  logitech: photo("sponsor-logitech", 1200, 365),
  paragon: photo("sponsor-paragon", 1123, 154),
  sandisk: photo("sponsor-sandisk", 1200, 121),
  serpapi: photo("sponsor-serpapi", 1200, 299),
  bittime: photo("sponsor-bittime", 806, 697),
  idcloudhost: photo("sponsor-idcloudhost", 430, 76),
  kahf: photo("sponsor-kahf", 993, 391),
  kai: photo("sponsor-kai", 622, 264),
  bodypack: photo("sponsor-bodypack", 643, 84),
  selangkah: photo("sponsor-selangkah", 1200, 225),
} as const;

export type Sponsor = { name: string; logo: Photo; url?: string };

/**
 * Confirmed sponsors per tier, from Diamond (largest logo) down to Bronze. Logo size follows the sponsorship deck.
 * `slots` is both the number of logos per row and the slots shown before the tier fills up.
 */
export const SPONSOR_TIERS: { name: string; height: number; min: number; slots: number; dot: string; sponsors: Sponsor[] }[] = [
  {
    name: "Diamond", height: 128, min: 220, slots: 1, dot: "var(--g-blue)",
    sponsors: [{ name: "Google for Developers", logo: SPONSOR_LOGOS.googleForDevelopers, url: "https://developers.google.com/" }],
  },
  {
    name: "Platinum", height: 108, min: 190, slots: 2, dot: "var(--ink)",
    sponsors: [
      { name: "Logitech", logo: SPONSOR_LOGOS.logitech, url: "https://www.logitech.com/" },
      { name: "SerpApi", logo: SPONSOR_LOGOS.serpapi, url: "https://serpapi.com/gdgbandung-home" },
    ],
  },
  { name: "Gold", height: 88, min: 150, slots: 4, dot: "var(--g-yellow)", sponsors: [] },
  {
    name: "Silver", height: 72, min: 170, slots: 6, dot: "var(--footer-muted)",
    sponsors: [
      { name: "Bhisa (Bhinneka Sangkuriang)", logo: SPONSOR_LOGOS.bhisa, url: "https://bhisa.id/" },
      { name: "Mayar", logo: SPONSOR_LOGOS.mayar, url: "https://mayar.id" },
      { name: "WPU Course", logo: SPONSOR_LOGOS.wpuCourse, url: "https://wpucourse.id/" },
      { name: "Paragon Corp", logo: SPONSOR_LOGOS.paragon, url: "https://www.paragon-innovation.com/" },
      { name: "Sandisk", logo: SPONSOR_LOGOS.sandisk, url: "https://www.sandisk.com/" },
      { name: "Bittime", logo: SPONSOR_LOGOS.bittime, url: "https://www.bittime.com/" },
      { name: "IDCloudHost", logo: SPONSOR_LOGOS.idcloudhost, url: "https://idcloudhost.com/" },
      // Hidden until the sponsorship is confirmed.
      // { name: "Kahf", logo: SPONSOR_LOGOS.kahf, url: "https://www.kahfeveryday.com/" },
      { name: "KAI", logo: SPONSOR_LOGOS.kai, url: "https://www.kai.id/" },
    ],
  },
  {
    name: "Bronze", height: 60, min: 96, slots: 9, dot: "#c26401",
    sponsors: [
      { name: "Brodo", logo: SPONSOR_LOGOS.brodo, url: "https://bro.do" },
      { name: "JetBrains", logo: SPONSOR_LOGOS.jetbrains, url: "https://www.jetbrains.com/" },
      { name: "Sessionize", logo: SPONSOR_LOGOS.sessionize, url: "https://sessionize.com/" },
      { name: "Bodypack", logo: SPONSOR_LOGOS.bodypack, url: "https://www.bodypack.com/" },
      { name: "Selangkah Agency", logo: SPONSOR_LOGOS.selangkah, url: "https://selangkahagency.com/" },
    ],
  },
];

export const SPONSOR_COUNT = SPONSOR_TIERS.reduce((total, tier) => total + tier.sponsors.length, 0);

/** The three parallel Tech Dimensions rooms shown on the home page. */
export const ROOMS = [
  {
    key: "listen",
    name: "Tech You Listen",
    description:
      "This room is dedicated entirely to talks. Industry practitioners and tech experts take turns on stage to share real stories from the field: projects they shipped, problems they solved, and trends they think deserve your attention. You don’t need a laptop. Just come curious, take notes, and bring your questions for the speakers.",
    fields: [
      { label: "Format", value: "Talks, back to back" },
      { label: "Laptop", value: "Not needed" },
    ],
  },
  {
    key: "inspire",
    name: "Tech You Inspire",
    description:
      "Every session in this room is led by a woman in tech, and it mixes two formats. First, a hands-on workshop where you learn by doing. Then, lightning talks with short, focused stories and insights from women who build, lead, and shape the tech industry. Come to pick up new skills, discover different paths into tech, and connect with speakers who might inspire your own journey. This room is open to all attendees.",
    fields: [
      { label: "Format", value: "Hands-on workshop, then lightning talks" },
      { label: "Open to", value: "All attendees" },
    ],
  },
  {
    key: "build",
    name: "Tech You Build",
    description:
      "This room is 100% hands-on. Start with a guided workshop where you follow along step by step. Then move to the Developer Playground to experiment, try new tools, and build something of your own. Bring a fully charged laptop and be ready to write code, break things, fix them, then ship!",
    fields: [
      { label: "Format", value: "Guided workshop, then Developer Playground" },
      { label: "Laptop", value: "Bring it, fully charged" },
    ],
  },
] as const;

/** Each answer is a list of paragraphs; paragraphs may contain inline HTML links. */
export type Faq = { question: string; answer: string[] };

const link = (href: string, text: string) => `<a href="${href}">${text}</a>`;
const connectLink = link(LINKS.connect, "connect.gdgbandung.com");

export const FAQS = {
  what: {
    question: "What is DevFest?",
    answer: [
      "DevFest is a global, community-led tech conference series hosted by Google Developer Groups (GDGs). Each DevFest event is crafted by its local organizers to fit the needs and interests of the local developer community. Think of it as an annual celebration of technology and community, happening in cities all over the world.",
    ],
  },
  annual: {
    question: "Is DevFest held every year?",
    answer: ["Yes, DevFest is an annual tech event for developers which is held in the period October - December."],
  },
  when: {
    question: "When and where is DevFest Bandung 2026 happening?",
    answer: ["The DevFest Bandung 2026 will take place on December 19, 2026, at the éL Hotel, Bandung."],
  },
  cloud: {
    question: "Is there a difference between DevFest and DevFest Cloud?",
    answer: [
      "DevFest is organized by GDG and contains general topics related to Android, Web, UI/UX, Flutter, Firebase, Cloud, and AI/ML.",
      "Meanwhile, DevFest Cloud is organized by GDG Cloud, whose topics will focus on Cloud technology, AI, ML and Data.",
    ],
  },
  register: {
    question: "How do I register for DevFest Bandung 2026?",
    answer: [
      `For registration, you can go directly to the following link: ${link("https://devfest.gdgbandung.com", "devfest.gdgbandung.com")}`,
      "Important: Please save the registration email containing the barcode to show when registering.",
    ],
  },
  transfer: {
    question: "If I cannot attend, can I give my ticket to someone else?",
    answer: ["No, you cannot give your ticket to someone else unless you have a clear and original ticket purchasing proof."],
  },
  refund: {
    question: "Will the registration fee be refunded if I cannot attend?",
    answer: ["No, your registration fee will not be refunded."],
  },
  onTheSpot: {
    question: "Will there be on-the-spot tickets?",
    answer: ["There will be no on-the-spot tickets. Participants who have not registered and have tickets cannot enter the venue and take part in the event."],
  },
  wristband: {
    question: "Will the tickets be exchanged for entry wristbands later?",
    answer: ["No, there’s no ticket exchange, you just need to show the barcode in the email after purchasing the ticket."],
  },
  laptop: {
    question: "Do I need to bring a laptop during activities?",
    answer: ["Bringing a laptop is optional. But if you want to take part in our workshop session then you have to bring a laptop."],
  },
  tracks: {
    question: "Am I free to choose the track during the event and can change tracks at will?",
    answer: [
      "You are free to choose the track you want according to your preferences. You can move between stages during the event as long as you don’t disturb other participants and stage capacity is still available.",
    ],
  },
  late: {
    question: "May I come late?",
    answer: ["We recommend that you do not arrive late because you will miss many exclusive opportunities from our events."],
  },
  directions: {
    question: "Where is the event room located from the main gate and parking location?",
    answer: ["We will make a video guide regarding the venue location and room plan. Stay up-to-date for the information in our Instagram account!"],
  },
  facilities: {
    question: "What facilities can participants get?",
    answer: ["Participants will get the opportunity to get exclusive door prizes, lunch, and cool SWAG."],
  },
  swag: {
    question: "If I can’t attend, will I still get SWAG?",
    answer: ["No, only in-person attendees can get SWAG."],
  },
  slides: {
    question: "Can I get the speaker slide?",
    answer: ["The speaker’s material slides will not be shared with the public, so please bring your own media for note-taking."],
  },
  support: {
    question: "I would love to support the GDG Bandung community, who can I contact?",
    answer: [`Feel free to reach out to us at: ${connectLink}`],
  },
  contact: {
    question: "Who can I contact if I have further questions?",
    answer: [`Feel free to reach out to us at: ${connectLink}`],
  },
} satisfies Record<string, Faq>;

export const FAQ_GROUPS: { title: string; faqs: Faq[] }[] = [
  { title: "About DevFest", faqs: [FAQS.what, FAQS.annual, FAQS.when, FAQS.cloud] },
  { title: "Registration & tickets", faqs: [FAQS.register, FAQS.transfer, FAQS.refund, FAQS.onTheSpot, FAQS.wristband] },
  { title: "On the day", faqs: [FAQS.laptop, FAQS.tracks, FAQS.late, FAQS.directions, FAQS.facilities, FAQS.swag, FAQS.slides] },
  { title: "Contact", faqs: [FAQS.support, FAQS.contact] },
];

export const HOME_FAQS: Faq[] = [FAQS.when, FAQS.register, FAQS.laptop, FAQS.tracks, FAQS.facilities];

/** Session formats, in the order the Speakers page filters list them. `pill` styles the format chip. */
export const SPEAKER_FORMATS = [
  { name: "Workshop", pill: "--pill-bg: var(--amber-soft); --pill-ink: var(--amber-ink)" },
  { name: "Tech Talk", pill: "--pill-bg: var(--blue-soft); --pill-ink: var(--blue-ink)" },
  { name: "Tech Roast", pill: "--pill-bg: var(--red-soft); --pill-ink: var(--red-ink)" },
  { name: "Panel Discussion", pill: "--pill-bg: var(--ink); --pill-ink: var(--white)" },
  { name: "Welcome Speech", pill: "--pill-bg: var(--green-soft); --pill-ink: var(--green-ink)" },
] as const;

export type SpeakerFormat = (typeof SPEAKER_FORMATS)[number]["name"];

/** Panels and the welcome speech have no session title of their own, so they never show "TBC". */
export const UNTITLED_FORMATS: readonly SpeakerFormat[] = ["Panel Discussion", "Welcome Speech"];

export type Speaker = {
  id: string;
  name: string;
  title: string;
  format: SpeakerFormat;
  session?: string;
  description?: string;
  about?: string;
};

export const speakerPhoto = (speaker: Speaker): Photo => ({ src: `/images/2026/speakers/${speaker.id}.webp`, width: 600, height: 600 });

/** Accepted speakers. The home page shows the first eight. */
export const SPEAKERS: Speaker[] = [
  {
    id: "esther",
    name: "Esther Irawati",
    title: "GDE AI & Cloud, Professor @Institut STTS",
    format: "Workshop",
    session: "From TPU to the Edge: Fine-Tuning Custom Open Models with LoRA and Tunix",
  },
  { id: "sandhika", name: "Sandhika Galih", title: "GDE Web & Co-Founder WPU.id", format: "Panel Discussion" },
  { id: "fini", name: "Fini Charisa", title: "Produk Marketing Supervisor @Bittime", format: "Tech Talk" },
  { id: "eko", name: "Eko Kurniawan Khannedy", title: "Technical Architect @Blibli.com", format: "Panel Discussion" },
  {
    id: "avip",
    name: "Avip Syaifulloh",
    title: "Chief Executive Officer @WPU Course",
    format: "Tech Talk",
    session: "Winning Enterprise Trust With Local AI For Fraud-Risk Detection",
    description:
      "Uploading confidential legal agreements and partnership contracts to cloud-based LLM APIs introduces severe privacy risks, regulatory compliance hurdles, and potential data leaks. This talk demonstrates building a Zero-Trust Legal Analysis Agent that runs entirely in the browser using local model.",
    about:
      "A highly motivated and passionate leader, bring a unique blend of technical expertise and business acumen to the table as CEO of WPU Course. With over 5 years of experience as a Software Engineer, developed various products in the tech industry with popular technology stacks and emerging technology.",
  },
  {
    id: "budi",
    name: "Budi Oktaviyan",
    title: "GDE Android",
    format: "Tech Talk",
    session: "Testing Jetpack Compose Migration with Google Artemis: Lessons from a Mobile Banking App",
    description:
      "Migrating a banking app from XML views to Jetpack Compose means every screen must match the original. This talk shows how Artemis, Google's open-source AI agent, verifies UI parity on real devices, runs the full money transfer flow, and generates PR reports, plus where it still needs help.",
    about: "An engineer who evolved from hands-on software development into technology leadership while staying connected to the engineering community.",
  },
  {
    id: "rizky",
    name: "Rizky Ramadhan",
    title: "Master of Tech Roast",
    format: "Tech Roast",
    session: "Tech Roast Session: 7 Deadly Sin Vibe Coder",
    description:
      "Vibe coding makes building a website as easy as typing a prompt, but AI-built sites hide serious sins. We will roast websites live, including a volunteer's, and expose the 7 Deadly Sins of Vibe Coders. Not anti-AI, but speed must not cost users' data. Leave with a pre-deploy checklist.",
    about: "CEO Samudra Interactive & Kapanaja.id, tech content creator and master of tech roast.",
  },
  { id: "faiz", name: "Faiz Intifada", title: "Design Engineer @Mayar.id", format: "Tech Talk" },
  { id: "dendi", name: "Muhammad Dendi P.", title: "Software Engineer @Mayar.id", format: "Tech Talk" },
  {
    id: "esa",
    name: "Esa Firman",
    title: "Founder @Menolak Ngantor",
    format: "Tech Talk",
    session: "Engineers Design Now, Designers Code Now. Good Luck",
    description:
      "AI is changing what designers and engineers can do on their own. A designer and an engineer explore Vibe Product Engineering: what each role does best, where AI helps, and how Design × Engineering collaboration changes. Expect friendly debate and a prediction on the future of product building.",
    about:
      "Founder of Menolak Ngantor, a platform about remote work, personal finance, and early retirement. Working since 2011 and remote since 2019, yet busier than ever finding ways to stop working. Meanwhile, still a Staff Engineer at BandLab to fund the dream.",
  },
  {
    id: "antonius",
    name: "Antonius Ryonathan P",
    title: "Creative Lead @Riung Connect & UI/UX Designer @ND Studio Asia",
    format: "Tech Talk",
    session: "Engineers Design Now, Designers Code Now. Good Luck",
    description:
      "AI is changing what designers and engineers can do on their own. A designer and an engineer explore Vibe Product Engineering: what each role does best, where AI helps, and how Design × Engineering collaboration changes. Expect friendly debate and a prediction on the future of product building.",
    about:
      "UI/UX Designer at ND Studio Asia and Co-founder & Creative Lead of Riung Connect. He loves turning ideas into interfaces, and occasionally interfaces into code. Lately he explores AI, vibe coding, and the blurring line between designers and engineers.",
  },
  { id: "theresa", name: "Theresa Tjandrawinata", title: "Founder, Yapp Creators", format: "Tech Talk" },
  { id: "ghifary", name: "Muhammad Ghifary", title: "GDE AI, Technology Strategy and Transformation Consultant at BitHealth", format: "Workshop" },
  {
    id: "samuel",
    name: "Samuel Ishak",
    title: "Marcom Manager · Logitech Indonesia",
    format: "Tech Talk",
    session: "Ctrl+Shift+AI: Working Beyond Mastery",
    description:
      "In the AI era, writing code is no longer the slowest part of your day. Switching windows, repeating tasks, and losing focus are. This talk explores how developers can design personal shortcuts with and workflows to stay in flow, and work smarter, not just faster.",
    about:
      "Samuel Ishak Putra, A passionate marketer who brings a unique blend of consumer insight and community-building to the table as Marketing Manager at Logitech Indonesia. With 11+ years of experience in marketing, he leads MXperience Club, a community of developers, creators, and designers, and shares what he has learned from watching them work in the AI era.",
  },
  {
    id: "novani",
    name: "Novani Sutikno",
    title: "Founder Coffio.id",
    format: "Tech Talk",
    session: "Tech Is the How, Humans Are the Why",
    description:
      "Drawing from my experience in IT Sales and as the founder of Coffio, this session explores how understanding people is the foundation of meaningful innovation, how technology can better serve human needs and strengthen connections.",
    about:
      "An IT Sales professional by career and a tech founder by passion. With years of experience helping businesses find the right technology solutions, she now brings a different perspective through Coffio, a platform that uses technology to turn digital discovery into real-world connections.",
  },
  { id: "dimas", name: "Dimas Satrio", title: "Business and Product Director @Ordent", format: "Panel Discussion" },
  {
    id: "made",
    name: "I Made Dedy Santra",
    title: "Vice President of IT Planning @PT KAI",
    format: "Panel Discussion",
    about:
      "Made Dedy is the Vice President of IT Planning at PT Kereta Api Indonesia (Persero), bringing over 14 years of experience across rail operations, Enterprise Resource Planning (ERP), he specializes in aligning IT strategy with enterprise business goals.",
  },
  { id: "danang", name: "Danang Juffry", title: "Program Manager, Developer Relations Indonesia & Brunei", format: "Welcome Speech" },
];

export const speakerPill = (format: SpeakerFormat) => SPEAKER_FORMATS.find((f) => f.name === format)?.pill ?? "";
