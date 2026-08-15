import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

async function generateShabnamSchool() {
  const svg = `
  <svg width="1280" height="720" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#030b1e" />
        <stop offset="50%" stop-color="#081836" />
        <stop offset="100%" stop-color="#020617" />
      </linearGradient>
      <linearGradient id="cyanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#06b6d4" />
        <stop offset="100%" stop-color="#3b82f6" />
      </linearGradient>
      <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0f224a" stop-opacity="0.8" />
        <stop offset="100%" stop-color="#09152e" stop-opacity="0.9" />
      </linearGradient>
    </defs>

    <!-- Background -->
    <rect width="1280" height="720" fill="url(#bgGrad)" />

    <!-- Browser / App Header -->
    <rect width="1280" height="70" fill="#030712" fill-opacity="0.95" />
    <line x1="0" y1="70" x2="1280" y2="70" stroke="#1e293b" stroke-width="1.5" />

    <!-- Logo & Name -->
    <circle cx="50" cy="35" r="18" fill="#0284c7" />
    <text x="50" y="41" font-family="Arial, sans-serif" font-size="16" font-weight="900" fill="#ffffff" text-anchor="middle">S</text>
    <text x="80" y="32" font-family="Arial, sans-serif" font-size="15" font-weight="800" fill="#ffffff" letter-spacing="1">SHABNAM CHILDREN SCHOOL</text>
    <text x="80" y="48" font-family="Arial, sans-serif" font-size="10" font-weight="600" fill="#38bdf8" letter-spacing="2">EXCELLENCE IN EDUCATION</text>

    <!-- Navigation links -->
    <text x="700" y="40" font-family="Arial, sans-serif" font-size="13" font-weight="600" fill="#38bdf8">Home</text>
    <text x="770" y="40" font-family="Arial, sans-serif" font-size="13" font-weight="500" fill="#94a3b8">Academics</text>
    <text x="865" y="40" font-family="Arial, sans-serif" font-size="13" font-weight="500" fill="#94a3b8">Admissions</text>
    <text x="965" y="40" font-family="Arial, sans-serif" font-size="13" font-weight="500" fill="#94a3b8">Facilities</text>
    <text x="1050" y="40" font-family="Arial, sans-serif" font-size="13" font-weight="500" fill="#94a3b8">Notice Board</text>

    <!-- Admission CTA Button in Header -->
    <rect x="1150" y="18" width="105" height="34" rx="8" fill="url(#cyanGrad)" />
    <text x="1202" y="40" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle">Apply Now</text>

    <!-- Hero Content -->
    <!-- Badge -->
    <rect x="60" y="105" width="220" height="28" rx="14" fill="#0369a1" fill-opacity="0.3" stroke="#0284c7" stroke-width="1" />
    <text x="170" y="123" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#38bdf8" text-anchor="middle" letter-spacing="1">★ ADMISSIONS OPEN 2025-26</text>

    <!-- Heading -->
    <text x="60" y="175" font-family="Arial, sans-serif" font-size="40" font-weight="900" fill="#ffffff" letter-spacing="-0.5">Empowering Minds,</text>
    <text x="60" y="225" font-family="Arial, sans-serif" font-size="40" font-weight="900" fill="#38bdf8" letter-spacing="-0.5">Shaping Future Leaders</text>

    <text x="60" y="270" font-family="Arial, sans-serif" font-size="15" fill="#94a3b8" width="600">
      Comprehensive CBSE curriculum with modern science labs, smart classrooms,
    </text>
    <text x="60" y="295" font-family="Arial, sans-serif" font-size="15" fill="#94a3b8">
      dedicated sports coaching, and individualized student mentorship.
    </text>

    <!-- Action Buttons -->
    <rect x="60" y="325" width="170" height="46" rx="10" fill="url(#cyanGrad)" />
    <text x="145" y="354" font-family="Arial, sans-serif" font-size="14" font-weight="700" fill="#ffffff" text-anchor="middle">Online Admission →</text>

    <rect x="245" y="325" width="170" height="46" rx="10" fill="#1e293b" stroke="#334155" stroke-width="1.5" />
    <text x="330" y="354" font-family="Arial, sans-serif" font-size="14" font-weight="600" fill="#e2e8f0" text-anchor="middle">Explore Campus</text>

    <!-- Stat Badges -->
    <g transform="translate(60, 410)">
      <rect width="130" height="75" rx="10" fill="url(#cardGrad)" stroke="#1e3a8a" stroke-width="1" />
      <text x="65" y="38" font-family="Arial, sans-serif" font-size="24" font-weight="900" fill="#38bdf8" text-anchor="middle">1,500+</text>
      <text x="65" y="58" font-family="Arial, sans-serif" font-size="11" font-weight="600" fill="#94a3b8" text-anchor="middle">Active Students</text>

      <rect x="145" y="0" width="130" height="75" rx="10" fill="url(#cardGrad)" stroke="#1e3a8a" stroke-width="1" />
      <text x="210" y="38" font-family="Arial, sans-serif" font-size="24" font-weight="900" fill="#38bdf8" text-anchor="middle">100%</text>
      <text x="210" y="58" font-family="Arial, sans-serif" font-size="11" font-weight="600" fill="#94a3b8" text-anchor="middle">Board Success</text>

      <rect x="290" y="0" width="130" height="75" rx="10" fill="url(#cardGrad)" stroke="#1e3a8a" stroke-width="1" />
      <text x="355" y="38" font-family="Arial, sans-serif" font-size="24" font-weight="900" fill="#38bdf8" text-anchor="middle">50+</text>
      <text x="355" y="58" font-family="Arial, sans-serif" font-size="11" font-weight="600" fill="#94a3b8" text-anchor="middle">Expert Faculty</text>
    </g>

    <!-- Right Side Feature Showcase Card (Notice Board & Campus Portal) -->
    <rect x="740" y="110" width="480" height="375" rx="16" fill="#08142c" stroke="#1d4ed8" stroke-width="1.5" />
    
    <!-- Card header -->
    <rect x="740" y="110" width="480" height="50" rx="16" fill="#0f2452" />
    <circle cx="765" cy="135" r="6" fill="#ef4444" />
    <circle cx="782" cy="135" r="6" fill="#f59e0b" />
    <circle cx="799" cy="135" r="6" fill="#10b981" />
    <text x="825" y="140" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#93c5fd">ACADEMIC NOTICE BOARD &amp; UPDATES</text>

    <!-- Notice Item 1 -->
    <rect x="760" y="180" width="440" height="65" rx="8" fill="#051026" stroke="#1e3a8a" stroke-width="1" />
    <text x="775" y="205" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#ffffff">Annual Science &amp; Robotics Exhibition 2025</text>
    <text x="775" y="228" font-family="Arial, sans-serif" font-size="11" fill="#38bdf8">📅 March 25, 2025 • Main Auditorium • Open to All Parents</text>

    <!-- Notice Item 2 -->
    <rect x="760" y="255" width="440" height="65" rx="8" fill="#051026" stroke="#1e3a8a" stroke-width="1" />
    <text x="775" y="280" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#ffffff">CBSE Board Exam Preparation &amp; Mock Tests</text>
    <text x="775" y="303" font-family="Arial, sans-serif" font-size="11" fill="#38bdf8">📅 Timetable released for Classes X &amp; XII</text>

    <!-- Notice Item 3 -->
    <rect x="760" y="330" width="440" height="65" rx="8" fill="#051026" stroke="#1e3a8a" stroke-width="1" />
    <text x="775" y="355" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#ffffff">New Smart Computer Lab &amp; STEM Center Inaugurated</text>
    <text x="775" y="378" font-family="Arial, sans-serif" font-size="11" fill="#38bdf8">🌟 60 High-Performance Workstations &amp; Coding Curriculum</text>

    <rect x="760" y="410" width="440" height="55" rx="8" fill="#1e3a8a" fill-opacity="0.4" stroke="#3b82f6" stroke-width="1" />
    <text x="980" y="443" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#60a5fa" text-anchor="middle">View Full Academic Calendar →</text>

    <!-- Bottom Feature Bar -->
    <rect x="0" y="520" width="1280" height="200" fill="#020817" />
    <line x1="0" y1="520" x2="1280" y2="520" stroke="#1e293b" stroke-width="1.5" />

    <g transform="translate(60, 550)">
      <rect width="260" height="130" rx="12" fill="#081836" stroke="#1e3a8a" stroke-width="1" />
      <text x="20" y="40" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#ffffff">Smart Classrooms</text>
      <text x="20" y="70" font-family="Arial, sans-serif" font-size="12" fill="#94a3b8">Interactive smart boards &amp; multimedia audio-visual learning.</text>
      <text x="20" y="105" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#38bdf8">Learn More →</text>

      <rect x="280" y="0" width="260" height="130" rx="12" fill="#081836" stroke="#1e3a8a" stroke-width="1" />
      <text x="300" y="40" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#ffffff">Advanced Laboratories</text>
      <text x="300" y="70" font-family="Arial, sans-serif" font-size="12" fill="#94a3b8">Physics, Chemistry, Biology and Computer STEM centers.</text>
      <text x="300" y="105" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#38bdf8">Learn More →</text>

      <rect x="560" y="0" width="260" height="130" rx="12" fill="#081836" stroke="#1e3a8a" stroke-width="1" />
      <text x="580" y="40" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#ffffff">Sports &amp; Athletics</text>
      <text x="580" y="70" font-family="Arial, sans-serif" font-size="12" fill="#94a3b8">Cricket turf, football grounds, indoor badminton &amp; gymnastics.</text>
      <text x="580" y="105" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#38bdf8">Learn More →</text>

      <rect x="840" y="0" width="320" height="130" rx="12" fill="url(#cyanGrad)" />
      <text x="865" y="45" font-family="Arial, sans-serif" font-size="18" font-weight="900" fill="#ffffff">Have Questions?</text>
      <text x="865" y="75" font-family="Arial, sans-serif" font-size="13" fill="#ffffff" opacity="0.9">Contact our admissions counselor today</text>
      <rect x="865" y="90" width="140" height="30" rx="6" fill="#ffffff" />
      <text x="935" y="110" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#0369a1" text-anchor="middle">Get in Touch</text>
    </g>
  </svg>
  `;

  await sharp(Buffer.from(svg))
    .png({ quality: 90 })
    .toFile('public/projects/shabnam-school.png');
  console.log('Successfully generated public/projects/shabnam-school.png');
}

async function generateMeemYaMeem() {
  const svg = `
  <svg width="1280" height="720" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="darkGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0a0703" />
        <stop offset="50%" stop-color="#1c1308" />
        <stop offset="100%" stop-color="#050302" />
      </linearGradient>
      <linearGradient id="goldTextGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#fef08a" />
        <stop offset="50%" stop-color="#eab308" />
        <stop offset="100%" stop-color="#ca8a04" />
      </linearGradient>
      <linearGradient id="goldCardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#2a1b0a" stop-opacity="0.8" />
        <stop offset="100%" stop-color="#120c05" stop-opacity="0.9" />
      </linearGradient>
    </defs>

    <!-- Background -->
    <rect width="1280" height="720" fill="url(#darkGoldGrad)" />

    <!-- Top Luxury Header -->
    <rect width="1280" height="75" fill="#070402" fill-opacity="0.95" />
    <line x1="0" y1="75" x2="1280" y2="75" stroke="#78350f" stroke-width="1" opacity="0.4" />

    <!-- Logo & Crest -->
    <rect x="50" y="20" width="35" height="35" rx="6" fill="#ca8a04" fill-opacity="0.2" stroke="#eab308" stroke-width="1.5" />
    <text x="67" y="45" font-family="'Cinzel', Georgia, serif" font-size="18" font-weight="900" fill="#fef08a" text-anchor="middle">م</text>
    <text x="100" y="36" font-family="'Cinzel', Georgia, serif" font-size="16" font-weight="800" fill="#fef08a" letter-spacing="3">MEEM YA MEEM</text>
    <text x="100" y="52" font-family="Arial, sans-serif" font-size="9" font-weight="700" fill="#ca8a04" letter-spacing="3">LUXURY LEATHER • DUBAI</text>

    <!-- Navigation -->
    <text x="680" y="44" font-family="Georgia, serif" font-size="13" font-weight="600" fill="#fef08a">The Collection</text>
    <text x="800" y="44" font-family="Georgia, serif" font-size="13" font-weight="400" fill="#d1d5db">Bespoke Monogram</text>
    <text x="960" y="44" font-family="Georgia, serif" font-size="13" font-weight="400" fill="#d1d5db">Craftsmanship</text>
    <text x="1085" y="44" font-family="Georgia, serif" font-size="13" font-weight="400" fill="#d1d5db">VIP Concierge</text>

    <!-- Hero Section -->
    <text x="60" y="140" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#eab308" letter-spacing="4">DUBAI • MILAN • LONDON</text>
    
    <text x="60" y="200" font-family="'Cinzel', Georgia, serif" font-size="44" font-weight="700" fill="#ffffff" letter-spacing="1">HANDCRAFTED</text>
    <text x="60" y="255" font-family="'Cinzel', Georgia, serif" font-size="44" font-weight="700" fill="url(#goldTextGrad)" letter-spacing="1">FULL-GRAIN LEATHER</text>

    <text x="60" y="305" font-family="Georgia, serif" font-size="16" font-style="italic" fill="#d1d5db" width="560">
      "Where modern Dubai minimalism meets centuries of master leather artisan heritage."
    </text>
    
    <text x="60" y="335" font-family="Arial, sans-serif" font-size="13" fill="#9ca3af">
      Hand-selected Italian full-grain hides, gold-plated hardware, and bespoke Arabic calligraphy hot-stamping.
    </text>

    <!-- CTA Buttons -->
    <rect x="60" y="375" width="200" height="48" rx="8" fill="url(#goldTextGrad)" />
    <text x="160" y="405" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#000000" text-anchor="middle" letter-spacing="1">EXPLORE COLLECTION</text>

    <rect x="275" y="375" width="180" height="48" rx="8" fill="transparent" stroke="#eab308" stroke-width="1.5" />
    <text x="365" y="405" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#fef08a" text-anchor="middle" letter-spacing="1">CUSTOM MONOGRAM</text>

    <!-- Right Side Luxury Products Bento -->
    <g transform="translate(720, 110)">
      <!-- Item 1: Signature Bag -->
      <rect width="250" height="270" rx="14" fill="url(#goldCardGrad)" stroke="#78350f" stroke-width="1.5" />
      <rect x="20" y="20" width="210" height="140" rx="8" fill="#170e06" stroke="#ca8a04" stroke-width="0.5" />
      <circle cx="125" cy="90" r="40" fill="#ca8a04" fill-opacity="0.2" />
      <text x="125" y="98" font-family="'Cinzel', Georgia, serif" font-size="32" font-weight="900" fill="#fef08a" text-anchor="middle">م</text>
      
      <text x="20" y="195" font-family="'Cinzel', Georgia, serif" font-size="15" font-weight="700" fill="#ffffff">The Royal Executive Tote</text>
      <text x="20" y="215" font-family="Arial, sans-serif" font-size="11" fill="#9ca3af">Full-Grain Italian Calfskin</text>
      <text x="20" y="245" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#eab308">AED 2,850 • $775 USD</text>

      <!-- Item 2: Wallet & Monogram -->
      <rect x="270" y="0" width="230" height="270" rx="14" fill="url(#goldCardGrad)" stroke="#78350f" stroke-width="1.5" />
      <rect x="290" y="20" width="190" height="140" rx="8" fill="#170e06" stroke="#ca8a04" stroke-width="0.5" />
      <text x="385" y="98" font-family="'Cinzel', Georgia, serif" font-size="28" font-weight="900" fill="#fef08a" text-anchor="middle">ميم</text>
      
      <text x="290" y="195" font-family="'Cinzel', Georgia, serif" font-size="15" font-weight="700" fill="#ffffff">Bespoke Slim Wallet</text>
      <text x="290" y="215" font-family="Arial, sans-serif" font-size="11" fill="#9ca3af">Gold Hot-Stamped Calligraphy</text>
      <text x="290" y="245" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#eab308">AED 850 • $230 USD</text>
    </g>

    <!-- Bottom Artisan Heritage Bar -->
    <rect x="0" y="470" width="1280" height="250" fill="#050302" />
    <line x1="0" y1="470" x2="1280" y2="470" stroke="#78350f" stroke-width="1" opacity="0.3" />

    <g transform="translate(60, 500)">
      <rect width="270" height="170" rx="12" fill="#150d05" stroke="#78350f" stroke-width="1" />
      <text x="25" y="45" font-family="'Cinzel', Georgia, serif" font-size="18" font-weight="700" fill="#fef08a">01. 100% Full-Grain</text>
      <text x="25" y="80" font-family="Arial, sans-serif" font-size="12" fill="#9ca3af">Sourced exclusively from certified heritage tanneries in Tuscany and Dubai.</text>
      <text x="25" y="140" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#eab308">AUTHENTICITY GUARANTEED</text>

      <rect x="290" y="0" width="270" height="170" rx="12" fill="#150d05" stroke="#78350f" stroke-width="1" />
      <text x="315" y="45" font-family="'Cinzel', Georgia, serif" font-size="18" font-weight="700" fill="#fef08a">02. Hand-Stitched</text>
      <text x="315" y="80" font-family="Arial, sans-serif" font-size="12" fill="#9ca3af">Traditional saddle-stitch craftsmanship offering exceptional durability for decades.</text>
      <text x="315" y="140" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#eab308">LIFETIME WARRANTY</text>

      <rect x="580" y="0" width="270" height="170" rx="12" fill="#150d05" stroke="#78350f" stroke-width="1" />
      <text x="605" y="45" font-family="'Cinzel', Georgia, serif" font-size="18" font-weight="700" fill="#fef08a">03. Custom Crest</text>
      <text x="605" y="80" font-family="Arial, sans-serif" font-size="12" fill="#9ca3af">Personalize your piece with custom 24k gold foil Arabic calligraphy initials.</text>
      <text x="605" y="140" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#eab308">BESPOKE ATELIER</text>

      <rect x="870" y="0" width="290" height="170" rx="12" fill="url(#goldTextGrad)" />
      <text x="895" y="50" font-family="'Cinzel', Georgia, serif" font-size="20" font-weight="900" fill="#000000">VIP Private Ordering</text>
      <text x="895" y="80" font-family="Arial, sans-serif" font-size="13" font-weight="600" fill="#1c1917">Connect directly with our Dubai concierge on WhatsApp</text>
      <rect x="895" y="105" width="180" height="38" rx="8" fill="#000000" />
      <text x="985" y="129" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#fef08a" text-anchor="middle">CHAT WITH ATELIER →</text>
    </g>
  </svg>
  `;

  await sharp(Buffer.from(svg))
    .png({ quality: 90 })
    .toFile('public/projects/meem-ya-meem.png');
  console.log('Successfully generated public/projects/meem-ya-meem.png');
}

async function run() {
  await generateShabnamSchool();
  await generateMeemYaMeem();
}

run();
