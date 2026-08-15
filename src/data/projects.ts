import { Project, CreativeWork, GalleryItem, ProcessStep, Capability } from '../types';

export const PROJECTS: Project[] = [
  {
    id: "shabnam-school",
    number: "01",
    name: "Shabnam School",
    category: "School Website",
    type: "live",
    filterCategory: "BUSINESS",
    description: "A modern responsive educational institution website designed for admissions, academic notifications, curriculum, campus facilities, and parent inquiries.",
    detailedDescription: "Shabnam Children English School is a premier educational portal designed to connect students, parents, and faculty. It features real-time notice boards, fee structure displays, academic calendar scheduling, and interactive inquiry submission with fast mobile-optimized performance.",
    image: "/projects/uploads/shabnam-school.png",
    gallery: [
      "/projects/uploads/shabnam-school.png"
    ],
    url: "https://shabnam-bxomxu5ak-fahim-team-20d4ab18.vercel.app/",
    technologies: ["React", "Tailwind CSS", "Vite", "Vercel", "Lucide Icons"],
    featured: true,
    planetTheme: {
      primaryColor: "#38bdf8",
      secondaryColor: "#1e3a8a",
      glowColor: "rgba(56, 189, 248, 0.4)",
      orbitRadius: 140,
      orbitSpeed: 35,
      textureStyle: "cyan-grid",
      badgeText: "LIVE ACADEMIC PORTAL"
    },
    features: [
      "Online Admission Inquiry Portal",
      "Interactive Academic Notice Board & Calendar",
      "Faculty & Academic Leadership Directory",
      "Campus Facilities & Laboratory Showcase",
      "Fast Mobile-Optimized Vercel Deployment"
    ],
    interactiveDemoType: "school_preview"
  },
  {
    id: "nazakat-official",
    number: "02",
    name: "Nazakat Attar and Perfumes",
    category: "Attar & Perfume Website",
    type: "live",
    filterCategory: "FRAGRANCE",
    description: "Luxury oriental fragrance & artisanal attars digital showcase featuring olfactory notes, dark gold aesthetics, and direct WhatsApp order flow.",
    detailedDescription: "Nazakat represents high-end luxury oriental fragrances and pure artisanal attars. The website features dark luxury aesthetics, fragrance scent pyramid breakdowns (Cambodian Oud, Damask Rose, Amber), custom bottle showcases, and seamless direct WhatsApp purchasing.",
    image: "/projects/uploads/nazakat.png",
    gallery: [
      "/projects/uploads/nazakat.png"
    ],
    url: "https://nazakat-3n9w6ozhy-fahim-team-20d4ab18.vercel.app/",
    technologies: ["React", "Tailwind CSS", "Vite", "Vercel", "Framer Motion"],
    featured: true,
    planetTheme: {
      primaryColor: "#c084fc",
      secondaryColor: "#581c87",
      glowColor: "rgba(192, 132, 252, 0.4)",
      orbitRadius: 190,
      orbitSpeed: 42,
      textureStyle: "purple-nebula",
      badgeText: "LIVE LUXURY STORE"
    },
    features: [
      "Interactive Olfactory Scent Pyramid (Top, Heart, Base Notes)",
      "Dark Luxury Aesthetics with Gold Typography",
      "Direct WhatsApp Instant Order Integration",
      "Bespoke Fragrance Gift Box & Bottle Showcase",
      "Multi-Size Concentrated Perfume Oils (3ml, 6ml, 12ml)"
    ],
    interactiveDemoType: "attar_notes"
  },
  {
    id: "meem-ya-meem",
    number: "03",
    name: "Meem Ya Meem",
    category: "Luxury Leather Brand Website",
    type: "live",
    filterCategory: "BRANDING",
    description: "Dubai-inspired handcrafted luxury leather accessories brand combining Arabic calligraphy elegance with bespoke craftsmanship.",
    detailedDescription: "Meem Ya Meem is a high-concept luxury leather brand combining Dubai architectural minimalism with handcrafted full-grain leather bags, belts, wallets, and custom monogram hot-stamping with Arabic calligraphy accents.",
    image: "/projects/uploads/meem-ya-meem.png",
    gallery: [
      "/projects/uploads/meem-ya-meem.png"
    ],
    url: "https://salim-black.vercel.app/",
    technologies: ["React", "Tailwind CSS", "Vite", "Vercel", "TypeScript"],
    featured: true,
    planetTheme: {
      primaryColor: "#eab308",
      secondaryColor: "#451a03",
      glowColor: "rgba(234, 179, 8, 0.4)",
      orbitRadius: 245,
      orbitSpeed: 50,
      textureStyle: "gold-rings",
      badgeText: "LIVE LUXURY BRAND"
    },
    features: [
      "Bespoke Leather Goods & Accessories Catalog",
      "Arabic Calligraphy Crest & Luxury Branding",
      "Handcrafted Belts, Wallets & Handbags Showcase",
      "VIP Private Concierge Ordering Concept",
      "Dark Luxury Middle-Eastern Aesthetic & Layout"
    ],
    interactiveDemoType: "leather_customizer"
  },
  {
    id: "azamgarh-car",
    number: "04",
    name: "Azamgarh Car",
    category: "Car Booking & Travel Website",
    type: "live",
    filterCategory: "TRAVEL",
    description: "Travel & taxi booking platform with interactive route distance calculation, transparent per-KM fare estimation, and instant WhatsApp booking dispatch.",
    detailedDescription: "Azamgarh Car is a specialized regional cab and travel service web application. Features interactive distance calculation, fleet vehicle selection (Sedan, SUV, Luxury), outstation packages, and instant WhatsApp booking dispatch.",
    image: "/projects/uploads/azamgarh-car.png",
    gallery: [
      "/projects/uploads/azamgarh-car.png"
    ],
    url: "https://azamgarh-car.vercel.app/",
    technologies: ["React", "Tailwind CSS", "Vite", "Vercel", "Travel Logic"],
    featured: true,
    planetTheme: {
      primaryColor: "#06b6d4",
      secondaryColor: "#164e63",
      glowColor: "rgba(6, 182, 212, 0.4)",
      orbitRadius: 300,
      orbitSpeed: 58,
      textureStyle: "cyan-grid",
      badgeText: "LIVE TRAVEL PLATFORM"
    },
    features: [
      "Real-Time Distance & Route Fare Calculator",
      "Fleet Vehicle Class Selector (Sedan / SUV / Executive)",
      "One-Tap Direct WhatsApp Cab Dispatch",
      "Transparent Per-Kilometer Pricing Breakdown",
      "Outstation, Airport Transfer & Local Tour Packages"
    ],
    interactiveDemoType: "car_fare"
  },
  {
    id: "indian-ro",
    number: "05",
    name: "Indian RO",
    category: "RO Water Purifier Business Website",
    type: "live",
    filterCategory: "SERVICES",
    description: "Professional water purifier sales, installation, repair service booking, and genuine spare parts platform.",
    detailedDescription: "Indian RO provides a clean digital portal for home & commercial water purification. Includes water TDS level diagnostic guidance, Annual Maintenance Contract (AMC) subscriptions, and doorstep technician service booking.",
    image: "/projects/uploads/indian-ro.png",
    gallery: [
      "/projects/uploads/indian-ro.png"
    ],
    url: "https://indianro.vercel.app/",
    technologies: ["React", "Tailwind CSS", "Vite", "Vercel", "Lucide Icons"],
    featured: true,
    planetTheme: {
      primaryColor: "#3b82f6",
      secondaryColor: "#1e3a8a",
      glowColor: "rgba(59, 130, 246, 0.4)",
      orbitRadius: 355,
      orbitSpeed: 66,
      textureStyle: "blue-water",
      badgeText: "LIVE SERVICE PORTAL"
    },
    features: [
      "Domestic & Commercial RO Product Showcase",
      "Annual Maintenance Contract (AMC) Subscription Plans",
      "Doorstep Technician & Emergency Repair Booking",
      "Genuine Spare Parts & Filter Cartridge Catalog",
      "Instant Service Request Dispatch via WhatsApp"
    ],
    interactiveDemoType: "ro_booking"
  },
  {
    id: "bhadohi-golden-rug",
    number: "06",
    name: "Bhadohi Golden Rug",
    category: "Luxury Rugs & Handcrafted Carpets",
    type: "live",
    filterCategory: "E-COMMERCE",
    description: "Exquisite handcrafted carpets and artisan rugs showcase celebrating world-renowned Bhadohi weaving heritage.",
    detailedDescription: "Bhadohi Golden Rug showcases masterfully hand-knotted luxury wool & silk rugs from Bhadohi, India. Features rich pattern galleries, custom size request workflows, texture detail views, and direct artisan-to-client inquiries.",
    image: "/projects/uploads/bhadohi-rug.png",
    gallery: [
      "/projects/uploads/bhadohi-rug.png"
    ],
    url: "https://goldenrug-9059x9g7z-fahim-team-20d4ab18.vercel.app/",
    technologies: ["React", "Tailwind CSS", "Vite", "Vercel", "Framer Motion"],
    featured: true,
    planetTheme: {
      primaryColor: "#f59e0b",
      secondaryColor: "#78350f",
      glowColor: "rgba(245, 158, 11, 0.4)",
      orbitRadius: 410,
      orbitSpeed: 74,
      textureStyle: "gold-rings",
      badgeText: "LIVE ARTISAN CARPETS"
    },
    features: [
      "Handcrafted Oriental & Modern Rug Collection",
      "Wool, Silk & Jute Weave Texture Visuals",
      "Custom Dimension & Loom Order Requests",
      "Rich Storytelling of Bhadohi Artisan Heritage",
      "Direct Wholesale & Retail Inquiry Integration"
    ],
    interactiveDemoType: "leather_customizer"
  },
  {
    id: "st-marys-school",
    number: "07",
    name: "St. Mary's School",
    category: "School Website",
    type: "live",
    filterCategory: "BUSINESS",
    description: "Distinguished academic institution website with comprehensive curriculum overviews, event calendars, and admissions portal.",
    detailedDescription: "St. Mary's School web platform is built to reflect educational rigor and community spirit. It features holistic academic program showcases, campus facilities, notice announcements, student activity galleries, and direct contact avenues for parents.",
    image: "/projects/uploads/st-marys.png",
    gallery: [
      "/projects/uploads/st-marys.png"
    ],
    url: "https://st-marys-q18ky1a0s-fahim-team-20d4ab18.vercel.app/",
    technologies: ["React", "Tailwind CSS", "Vite", "Vercel", "Lucide Icons"],
    featured: true,
    planetTheme: {
      primaryColor: "#10b981",
      secondaryColor: "#064e3b",
      glowColor: "rgba(16, 185, 129, 0.4)",
      orbitRadius: 465,
      orbitSpeed: 82,
      textureStyle: "emerald-vector",
      badgeText: "LIVE SCHOOL PORTAL"
    },
    features: [
      "Comprehensive Academic Curriculum Breakdown",
      "Real-Time Circulars & Event Calendar",
      "Campus Sports & Laboratory Infrastructure",
      "Interactive Admissions Inquiry Portal",
      "Responsive Multi-Device Academic Showcase"
    ],
    interactiveDemoType: "school_preview"
  }
];

export const CREATIVE_WORKS: CreativeWork[] = [
  {
    id: "work-1",
    title: "Celestial Fragrance Packaging",
    category: "Attar Bottle Concepts",
    description: "Gold filigree and deep cobalt glass bottle design concepts crafted for oriental attars.",
    image: "/projects/uploads/nazakat.png",
    tags: ["Packaging", "3D Visuals", "Branding"]
  },
  {
    id: "work-2",
    title: "Middle Eastern Luxury Identity",
    category: "Brand Identity",
    description: "Bilingual typography and crest design for Dubai-inspired luxury leather accessories.",
    image: "/projects/uploads/meem-ya-meem.png",
    tags: ["Logo Design", "Bilingual Typography", "Identity"]
  },
  {
    id: "work-3",
    title: "Bhadohi Weaving Artisan Legacy",
    category: "Handcrafted Textile Heritage",
    description: "Rich visual storytelling celebrating the timeless craftsmanship of Bhadohi carpet looms.",
    image: "/projects/uploads/bhadohi-rug.png",
    tags: ["Artisan", "Textile Heritage", "Carpet Design"]
  },
  {
    id: "work-4",
    title: "Neomorphic Travel Dashboard",
    category: "Website UI Designs",
    description: "Futuristic dark-mode route navigation and vehicle dispatch interface.",
    image: "/projects/uploads/azamgarh-car.png",
    tags: ["UI/UX", "Dashboard", "Interactive UI"]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    projectId: "shabnam-school",
    projectName: "Shabnam School",
    category: "School Website",
    title: "Academic Portal Homepage",
    image: "/projects/uploads/shabnam-school.png",
    path: "shabnam-bxomxu5ak-fahim-team-20d4ab18.vercel.app"
  },
  {
    id: "gal-2",
    projectId: "nazakat-official",
    projectName: "Nazakat Attar and Perfumes",
    category: "Attar & Perfume Website",
    title: "Luxury Fragrance Showcase",
    image: "/projects/uploads/nazakat.png",
    path: "nazakat-3n9w6ozhy-fahim-team-20d4ab18.vercel.app"
  },
  {
    id: "gal-3",
    projectId: "meem-ya-meem",
    projectName: "Meem Ya Meem",
    category: "Luxury Leather Brand Website",
    title: "Dubai Luxury Leather Showcase",
    image: "/projects/uploads/meem-ya-meem.png",
    path: "salim-black.vercel.app"
  },
  {
    id: "gal-4",
    projectId: "azamgarh-car",
    projectName: "Azamgarh Car",
    category: "Car Booking & Travel Website",
    title: "Route & Fare Calculator Interface",
    image: "/projects/uploads/azamgarh-car.png",
    path: "azamgarh-car.vercel.app"
  },
  {
    id: "gal-5",
    projectId: "indian-ro",
    projectName: "Indian RO",
    category: "RO Water Purifier Business Website",
    title: "RO Service & Parts Portal",
    image: "/projects/uploads/indian-ro.png",
    path: "indianro.vercel.app"
  },
  {
    id: "gal-6",
    projectId: "bhadohi-golden-rug",
    projectName: "Bhadohi Golden Rug",
    category: "Luxury Rugs & Handcrafted Carpets",
    title: "Artisan Hand-Knotted Carpet Showcase",
    image: "/projects/uploads/bhadohi-rug.png",
    path: "goldenrug-9059x9g7z-fahim-team-20d4ab18.vercel.app"
  },
  {
    id: "gal-7",
    projectId: "st-marys-school",
    projectName: "St. Mary's School",
    category: "School Website",
    title: "Academic Excellence & Campus Portal",
    image: "/projects/uploads/st-marys.png",
    path: "st-marys-q18ky1a0s-fahim-team-20d4ab18.vercel.app"
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "IDEA",
    subtitle: "CONCEPT ORBIT",
    description: "Understanding the core purpose, target audience, and unique identity of the proposed digital world.",
    details: ["Goal definition", "Visual direction discovery", "Scope mapping"],
    icon: "Lightbulb"
  },
  {
    number: "02",
    title: "DISCOVERY",
    subtitle: "UNIVERSE MAPPING",
    description: "Analyzing user behavior, visual archetypes, content architecture, and functional prerequisites.",
    details: ["Information hierarchy", "User flow journey", "Brand story framing"],
    icon: "Compass"
  },
  {
    number: "03",
    title: "DESIGN",
    subtitle: "VISUAL SYNTHESIS",
    description: "Sculpting immersive UI layouts, bespoke color schemes, micro-animations, and responsive breakpoints.",
    details: ["UI/UX prototyping", "Typography pairing", "Interactive element styling"],
    icon: "Palette"
  },
  {
    number: "04",
    title: "BUILD",
    subtitle: "CORE ASSEMBLY",
    description: "Engineering clean, performant React/TypeScript code with smooth motion and responsive layout precision.",
    details: ["Component crafting", "State logic integration", "Cross-device testing"],
    icon: "Code2"
  },
  {
    number: "05",
    title: "LAUNCH",
    subtitle: "ORBITAL DEPLOYMENT",
    description: "Deploying to cloud servers, optimizing performance assets, and delivering a functional web world.",
    details: ["Vercel/Cloud deployment", "Performance calibration", "Final universe release"],
    icon: "Rocket"
  }
];

export const CAPABILITIES: Capability[] = [
  {
    id: "web-worlds",
    title: "WEB WORLDS",
    subtitle: "Modern Responsive Websites",
    description: "Custom-built, high-impact websites designed from scratch with responsive layouts, fast load speeds, and engaging interactive components.",
    iconName: "Globe",
    highlights: ["React & TypeScript", "Tailwind CSS Layouts", "Smooth Animation Loops"]
  },
  {
    id: "digital-stores",
    title: "DIGITAL STORES",
    subtitle: "E-Commerce Experiences",
    description: "Product-focused storefronts designed to showcase luxury items, fragrances, accessories, and products with intuitive checkout paths.",
    iconName: "ShoppingBag",
    highlights: ["Product Visualizers", "WhatsApp Direct Checkout", "Custom Product Cards"]
  },
  {
    id: "brand-universes",
    title: "BRAND UNIVERSES",
    subtitle: "Digital Brand Identities",
    description: "Holistic web identity concepts that fuse logo craft, color psychology, custom typography, and brand storytelling into a cohesive experience.",
    iconName: "Sparkles",
    highlights: ["Arabic-English Branding", "Luxury Identity Design", "Custom Vector Design"]
  },
  {
    id: "landing-planets",
    title: "LANDING PLANETS",
    subtitle: "Modern Landing Pages",
    description: "High-conversion single-page digital experiences focused on single products, regional services, or campaign launches.",
    iconName: "Zap",
    highlights: ["Clear Value Messages", "Interactive Calculators", "Instant Contact Triggers"]
  },
  {
    id: "visual-experiences",
    title: "VISUAL EXPERIENCES",
    subtitle: "Creative Interfaces & UI/UX",
    description: "Tailored UI design concepts, dashboards, interactive card components, and bespoke micro-interactions.",
    iconName: "Layers",
    highlights: ["Glassmorphic Panels", "Dark & Cyber Themes", "Custom Card Interactions"]
  },
  {
    id: "ai-creations",
    title: "AI CREATIONS",
    subtitle: "AI-Assisted Development",
    description: "Leveraging cutting-edge AI tools to generate imagery, assist code generation, structure data, and craft modern digital tools rapidly.",
    iconName: "Cpu",
    highlights: ["AI Visual Assets", "Intelligent Workflows", "Rapid Concept Prototyping"]
  }
];
