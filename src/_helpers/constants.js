export const WORLD_CONFIG = {
  BOUNDARY_RADIUS: 44,
  CAR_MAX_SPEED: 16,
  CAR_REVERSE_SPEED: 8,
  CAR_ACCEL: 22,
  CAR_DECEL: 14,
  CAR_TURN_SPEED: 2.6,
  BOOST_MULTIPLIER: 1.65,
  INTERACT_RADIUS: 5.2,
  ORB_COLLECT_RADIUS: 2.4,
  BOOST_PAD_RADIUS: 2.6,
  CAMERA_HEIGHT: 9.5,
  CAMERA_DISTANCE: 14.5,
};

export const CAR_PRESETS = {
  paints: [
    { id: "teal", name: "Cyber Teal", hex: "#5eead4" },
    { id: "purple", name: "Neon Violet", hex: "#c084fc" },
    { id: "crimson", name: "Track Red", hex: "#fb7185" },
    { id: "amber", name: "Solar Gold", hex: "#fbbf24" },
    { id: "white", name: "Arctic Pearl", hex: "#e2e8f0" },
    { id: "stealth", name: "Stealth Carbon", hex: "#1e293b" },
  ],
  kits: [
    { id: "coupe", name: "Street Coupe", desc: "Clean aerodynamic profile" },
    { id: "gt", name: "Aero GT", desc: "Wide splitter & rear GT wing" },
    { id: "rally", name: "Cyber Rally", desc: "Raised stance & roof lightbar" },
  ],
  rims: [
    { id: "alloy", name: "Silver Alloy", hex: "#cbd5e1" },
    { id: "dark", name: "Matte Gunmetal", hex: "#334155" },
    { id: "gold", name: "Track Gold", hex: "#f59e0b" },
    { id: "teal", name: "Neon Cyan", hex: "#5eead4" },
  ],
  underglows: [
    { id: "teal", name: "Teal", hex: "#5eead4" },
    { id: "purple", name: "Violet", hex: "#c084fc" },
    { id: "coral", name: "Coral", hex: "#fb7185" },
    { id: "amber", name: "Amber", hex: "#fbbf24" },
    { id: "none", name: "Off", hex: null },
  ],
};

export const DEFAULT_CAR_CONFIG = {
  paint: "#5eead4",
  kit: "gt",
  rim: "#cbd5e1",
  underglow: "#5eead4",
};

export const BOOST_PADS = [
  { id: "pad-1", position: [12, 0, -14], rotation: Math.PI / 4 },
  { id: "pad-2", position: [-12, 0, 14], rotation: -Math.PI / 4 },
  { id: "pad-3", position: [0, 0, 20], rotation: Math.PI / 2 },
  { id: "pad-4", position: [0, 0, -11], rotation: 0 },
];

export const STUNT_RAMPS = [
  { id: "ramp-1", position: [8, 0, 8], rotation: Math.PI / 4 },
  { id: "ramp-2", position: [-9, 0, -10], rotation: -Math.PI / 4 },
];

export const KNOCKABLE_PROPS = [
  { id: "cone-1", type: "cone", position: [4.5, 0, -5] },
  { id: "cone-2", type: "cone", position: [5.4, 0, -5.6] },
  { id: "cone-3", type: "cone", position: [4.8, 0, -6.5] },
  { id: "cone-4", type: "cone", position: [-5, 0, 6] },
  { id: "cone-5", type: "cone", position: [-5.9, 0, 6.7] },
  { id: "crate-1", type: "crate", position: [10, 0, 2] },
  { id: "crate-2", type: "crate", position: [10.9, 0, 2.5] },
  { id: "crate-3", type: "crate", position: [-10, 0, -2] },
  { id: "crate-4", type: "crate", position: [-10.9, 0, -2.5] },
];

export const COLORS = {
  BG: "#7dd3fc",
  GRASS: "#2e8b57",
  GRASS_LIGHT: "#3cb371",
  ASPHALT: "#2d3440",
  WATER: "#0284c7",
  SAND: "#e2c799",
  TEAL: "#14b8a6",
  PURPLE: "#a855f7",
  CORAL: "#f43f5e",
  AMBER: "#f59e0b",
  BLUE: "#3b82f6",
  EMERALD: "#10b981",
};

export const STATIONS = [
  {
    id: "hub",
    sector: "00",
    label: "Command Hub",
    shortLabel: "Hub",
    subtitle: "Spawn & Overview",
    position: [0, 0, 0],
    color: COLORS.TEAL,
    shape: "core",
    xp: 100,
  },
  {
    id: "about",
    sector: "01",
    label: "Identity & Stack",
    shortLabel: "About",
    subtitle: "Bio, Stats & Tech Matrix",
    position: [0, 0, -18],
    color: COLORS.TEAL,
    shape: "crystal",
    xp: 150,
  },
  {
    id: "experience",
    sector: "02",
    label: "Career Log",
    shortLabel: "Experience",
    subtitle: "Work History & Roles",
    position: [18, 0, -8],
    color: COLORS.PURPLE,
    shape: "pillars",
    xp: 200,
  },
  {
    id: "projects",
    sector: "03",
    label: "Project Arcade",
    shortLabel: "Projects",
    subtitle: "7 Shipped Builds",
    position: [14, 0, 14],
    color: COLORS.CORAL,
    shape: "arcade",
    xp: 250,
  },
  {
    id: "lab",
    sector: "04",
    label: "Academy & Lab",
    shortLabel: "Lab & Edu",
    subtitle: "Education & Current Focus",
    position: [-14, 0, 14],
    color: COLORS.AMBER,
    shape: "cube",
    xp: 150,
  },
  {
    id: "contact",
    sector: "05",
    label: "Comms Tower",
    shortLabel: "Contact",
    subtitle: "Direct Transmission",
    position: [-18, 0, -8],
    color: COLORS.BLUE,
    shape: "tower",
    xp: 150,
  },
];

export const DATA_ORBS = [
  { id: "orb-1", position: [9, 1.1, -13], color: COLORS.TEAL, fact: "Built 15+ full-stack & frontend web applications." },
  { id: "orb-2", position: [17, 1.1, 3], color: COLORS.PURPLE, fact: "Currently Frontend Engineer at PropSoch in Bengaluru." },
  { id: "orb-3", position: [0, 1.1, 16], color: COLORS.CORAL, fact: "Shipped Beeros e-commerce with Razorpay & Passport.js." },
  { id: "orb-4", position: [-16, 1.1, 3], color: COLORS.AMBER, fact: "Deep-diving into Docker, containers & Clean Architecture." },
  { id: "orb-5", position: [-9, 1.1, -13], color: COLORS.BLUE, fact: "Open to exciting collaborations & engineering challenges." },
  { id: "orb-6", position: [0, 1.1, -9], color: COLORS.EMERALD, fact: "MERN Stack specialist: MongoDB, Express, React, Node.js." },
];

export const PROFILE = {
  name: "Amaan Sheikh",
  title: "MERN Stack & Frontend Engineer",
  location: "India (Bengaluru / Remote)",
  status: "Open to opportunities",
  avatar: "/Amaan_Passport_Size.jpeg",
  bio: [
    "I'm a Software Developer building modern web apps with the MERN stack. I turn ideas into clean, maintainable, and high-impact digital products.",
    "Currently working as a Frontend Engineer at PropSoch in Bengaluru, crafting proptech calculators, discovery filters, and scalable UI systems.",
    "Focused on scalable frontend/backend architecture, smooth 3D/interactive UX, and shipping production-ready software.",
  ],
  quote: "The best way to predict the future is to build it.",
  quoteAuthor: "Alan Kay",
};

export const STATS = [
  { value: "15+", label: "Projects Shipped" },
  { value: "1+", label: "Year Experience" },
  { value: "10+", label: "Core Technologies" },
  { value: "5", label: "Roles & Internships" },
];

export const TECH_STACK = [
  { name: "React", category: "Frontend", color: "#61DAFB" },
  { name: "Next.js", category: "Frontend", color: "#f0f0f5" },
  { name: "TypeScript", category: "Language", color: "#3178C6" },
  { name: "JavaScript", category: "Language", color: "#F7DF1E" },
  { name: "Tailwind CSS", category: "Styling", color: "#06B6D4" },
  { name: "Three.js / R3F", category: "3D / WebGL", color: "#5eead4" },
  { name: "Node.js", category: "Backend", color: "#68A063" },
  { name: "Express", category: "Backend", color: "#f0f0f5" },
  { name: "MongoDB", category: "Database", color: "#47A248" },
  { name: "Firebase", category: "Cloud", color: "#FFCA28" },
  { name: "AWS", category: "Cloud", color: "#FF9900" },
  { name: "Docker", category: "DevOps", color: "#2496ED" },
];

export const EXPERIENCE = [
  {
    role: "Frontend Engineer",
    company: "PropSoch",
    location: "Bengaluru",
    period: "Mar 2026 - Present",
    current: true,
    desc: "Building frontend systems for a proptech platform — interactive calculators, discovery filters, and scalable UI.",
    tech: ["React", "Next.js", "TypeScript", "Tailwind"],
  },
  {
    role: "Freelance Developer",
    company: "Fstone Technologies",
    location: "Remote",
    period: "Dec 2025",
    link: "https://www.fstonetechnologies.com",
    desc: "Built fstonetechnologies.com from scratch — full design and development.",
    tech: ["React", "Full Stack", "UI/UX"],
  },
  {
    role: "MERN Stack Developer",
    company: "Brainey Sensie",
    location: "Remote",
    period: "Nov 2024 - Nov 2025",
    desc: "Full-stack MERN development — features, REST APIs, and production maintenance.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
  },
  {
    role: "Freelance React Developer",
    company: "Stackerbee Technologies",
    location: "Remote",
    period: "Nov - Dec 2024",
    desc: "Built React-based full-stack features for the company's core product.",
    tech: ["React", "Node.js", "Full Stack"],
  },
  {
    role: "Full Stack Intern",
    company: "Yhills",
    location: "Noida",
    period: "2024",
    desc: "Hands-on full-stack internship — built production-style projects with modern frameworks.",
    tech: ["MERN", "JavaScript", "Git"],
  },
];

export const PROJECTS = [
  {
    title: "Beeros",
    subtitle: "Clothing Brand E-commerce",
    description: "Full-featured clothing brand store with MERN stack, Razorpay gateway, Passport.js auth, and responsive design.",
    image: "/Beeros_Img.png",
    link: "https://beeros.in",
    tech: ["MERN", "Razorpay", "Passport.js", "MongoDB"],
    color: "#5eead4",
    caseStudy: {
      role: "Full-Stack Developer",
      problem: "Needed a complete, production-ready storefront for a clothing brand with secure authentication, inventory browsing, and reliable Indian payment processing.",
      architecture: "Built on the MERN stack (MongoDB, Express, React, Node.js) with Passport.js session/OAuth authentication and Razorpay webhook-verified checkout.",
      highlights: [
        "Integrated Razorpay payment gateway with order verification and failure handling.",
        "Implemented Passport.js authentication and persistent cart/order state in MongoDB.",
        "Designed a responsive mobile-first product catalog and checkout flow.",
      ],
      outcome: "Shipped live to production at beeros.in handling end-to-end storefront browsing and payments.",
    },
  },
  {
    title: "AI Notes",
    subtitle: "Intelligent Note-Taking",
    description: "AI-powered note-taking app with automated summarization, semantic search, and intelligent suggestions.",
    image: "/Ai_notes.jpg",
    link: "https://ai-notes-front-end.vercel.app/",
    tech: ["React", "OpenAI API", "Node.js"],
    color: "#c084fc",
    caseStudy: {
      role: "Full-Stack Developer",
      problem: "Long-form study and engineering notes quickly become hard to review and search without manual tagging.",
      architecture: "React frontend paired with a Node.js backend that orchestrates OpenAI API calls for summarization, key-point extraction, and smart search.",
      highlights: [
        "Built one-click AI summarization to condense lengthy notes into actionable bullet points.",
        "Added context-aware search and intelligent note suggestions.",
        "Handled async streaming/loading states cleanly for responsive UX.",
      ],
      outcome: "Deployed on Vercel with fast note creation, summarization, and retrieval.",
    },
  },
  {
    title: "Netflix Clone",
    subtitle: "Streaming Platform UI",
    description: "Netflix-inspired streaming UI with Firebase auth, watchlist management, and real-time TMDB data.",
    image: "/Netlfix.png",
    link: "https://netflix-clone-vert-delta.vercel.app/",
    tech: ["React", "Firebase", "TMDB API"],
    color: "#fb7185",
    caseStudy: {
      role: "Frontend Developer",
      problem: "Replicating a media-heavy streaming experience requires smooth horizontal carousels, dynamic trailer/metadata fetching, and user-specific watchlists.",
      architecture: "React SPA backed by Firebase Authentication & Firestore for user watchlists, consuming live movie/TV catalogs from the TMDB API.",
      highlights: [
        "Implemented Firebase email/password auth with protected routes and persistent user watchlists.",
        "Built responsive category rows and hero banners powered by live TMDB endpoints.",
        "Optimized image loading and layout responsiveness across desktop and mobile viewports.",
      ],
      outcome: "Delivered a responsive streaming UI with real-time catalog discovery and personal watchlists.",
    },
  },
  {
    title: "E-Commerce",
    subtitle: "Shopping Platform",
    description: "Modern shopping application with product listings, cart state, checkout flow, and Stripe integration.",
    image: "/Ecom.png",
    link: "https://ecom-two-pink-20.vercel.app/",
    tech: ["MERN", "Redux", "Stripe"],
    color: "#5eead4",
    caseStudy: {
      role: "Full-Stack Developer",
      problem: "Managing complex cart state, product filtering, and secure international card payments in a single-page storefront.",
      architecture: "MERN stack with Redux for predictable global cart/filter state and Stripe Checkout for PCI-compliant payment processing.",
      highlights: [
        "Centralized cart quantities, totals, and product filters in Redux.",
        "Integrated Stripe payment sessions with success and cancellation handling.",
        "Structured RESTful APIs for products, users, and order history.",
      ],
      outcome: "Production-style e-commerce flow deployed on Vercel with end-to-end cart and Stripe checkout.",
    },
  },
  {
    title: "Abdullah Jewels",
    subtitle: "Jewellery Storefront",
    description: "Frontend jewellery storefront for browsing curated collections and contacting the owner directly.",
    image: "/shop.png",
    link: "https://shop-neon-nine.vercel.app/",
    tech: ["React", "Tailwind", "Vercel"],
    color: "#c084fc",
    caseStudy: {
      role: "Frontend Developer",
      problem: "A local jewellery business needed a clean, trustworthy online catalog so customers could browse pieces and inquire directly.",
      architecture: "Lightweight React + Tailwind CSS storefront deployed on Vercel for instant page loads and mobile-first browsing.",
      highlights: [
        "Crafted a high-contrast visual gallery tailored for jewellery photography.",
        "Built direct inquiry links so buyers can contact the store owner immediately.",
        "Optimized asset delivery and responsive breakpoints for mobile shoppers.",
      ],
      outcome: "Live digital catalog enabling customers to browse collections from any device.",
    },
  },
  {
    title: "Chat App",
    subtitle: "Real-Time Messaging",
    description: "Real-time chat platform with Socket.io, user authentication, and instant friend messaging.",
    image: "/Chat.png",
    link: "https://amaan-chat-app-fe.vercel.app/",
    tech: ["Socket.io", "Express", "React"],
    color: "#fb7185",
    caseStudy: {
      role: "Full-Stack Developer",
      problem: "Standard HTTP polling introduces lag and unnecessary server load for interactive 1-on-1 messaging.",
      architecture: "React client connected via bidirectional WebSockets (Socket.io) to an Express + Node.js server with authenticated user sessions.",
      highlights: [
        "Implemented real-time message delivery and online presence via Socket.io rooms.",
        "Built user authentication and friend-list messaging workflows.",
        "Handled socket reconnection and instant UI scroll-to-latest behavior.",
      ],
      outcome: "Low-latency real-time messaging app deployed on Vercel.",
    },
  },
  {
    title: "Consultancy",
    subtitle: "Modern Landing Page",
    description: "Sleek consultancy website featuring service exploration, smooth motion, and an interactive contact flow.",
    image: "/Consultancy.png",
    link: "https://amaan-consultancy-modern-frontend-p.vercel.app/",
    tech: ["React", "Framer Motion", "UI/UX"],
    color: "#5eead4",
    caseStudy: {
      role: "Frontend Developer & Designer",
      problem: "Consultancy landing pages often feel static and fail to clearly guide visitors toward booking a consultation.",
      architecture: "React + Framer Motion frontend focused on clear service hierarchy, micro-interactions, and conversion-ready contact sections.",
      highlights: [
        "Designed animated service sections and smooth scroll transitions with Framer Motion.",
        "Structured clear CTAs and an interactive contact flow.",
        "Maintained crisp typography and responsive layout across screen sizes.",
      ],
      outcome: "Modern, high-converting consultancy landing experience hosted on Vercel.",
    },
  },
];

export const EDUCATION = [
  {
    title: "BCA (Bachelor of Computer Applications)",
    place: "IGNOU University",
    period: "2022 - 2026",
    type: "Graduation",
  },
  {
    title: "MERN Stack Development Course",
    place: "Acciojob, Noida",
    period: "Dec 2024 - Aug 2025",
    extra: "Weekends Batch",
    type: "Professional",
  },
  {
    title: "Full Stack Development Diploma",
    place: "Yhills, Noida",
    period: "2024",
    type: "Diploma",
  },
  {
    title: "C++ Certification",
    place: "Smart Computer, Delhi",
    period: "Completed",
    type: "Certification",
  },
  {
    title: "Senior Secondary School",
    place: "School Pass Out",
    period: "2022",
    type: "School",
  },
];

export const CURRENT_FOCUS = {
  mainTitle: "Mastering Docker & Containerization",
  mainDesc: "Deep-diving into containerization, reproducible dev environments, Docker Compose, and microservice orchestration.",
  tags: ["Containers", "Images", "Compose", "Volumes", "Networks"],
  stackFocus: ["React 19", "Tailwind v4", "Three.js / R3F", "MongoDB"],
  listeningTo: "Lo-Fi Coding Beats",
  reading: "Clean Architecture",
};

export const FORMSPREE_URL = "https://formspree.io/f/xwvvewva";

export const SOCIALS = [
  {
    id: "email",
    label: "Email",
    sub: "amaansheikhbrothers@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=amaansheikhbrothers@gmail.com",
  },
  {
    id: "github",
    label: "GitHub",
    sub: "@Amaan1911",
    href: "https://github.com/Amaan1911",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    sub: "Amaan Sheikh",
    href: "https://www.linkedin.com/in/amaan-sheikh-3b25a2317/",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    sub: "Quick Chat",
    href: "https://wa.me/qr/VYUIPCRU4S2ZF1",
  },
];
