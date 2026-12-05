export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  context: string;
}

export interface ExpertiseItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  metric: string;
}

export type ProjectCategory =
  | 'All'
  | 'Digital Product'
  | 'Brand Identity'
  | '3D & Spatial'
  | 'Web Architecture';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'All'>;
  disciplineLine: string;
  year: string;
  location: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  outcomes: { label: string; value: string }[];
  palette: string[];
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  craftFocus: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  studio: string;
  location: string;
  summary: string;
  highlights: string[];
}

export const DESIGNER_PROFILE = {
  name: 'Alexander Davies',
  title: 'Creative Director & Multidisciplinary Product Designer',
  studios: 'Zurich · Tokyo',
  availability: 'Accepting Q1 2027 Commissions',
  email: 'hello@alexanderdavies.studio',
  whatsappNumber: '41795550148',
  whatsappDisplay: '+41 79 555 01 48',
  portraitImage: '/src/assets/images/designer_portrait_1796450922935.jpg',
  bioLead:
    'I architect dark-luxury digital products, spatial web experiences, and tactile brand worlds for visionary technology and cultural pioneers.',
  bioBody:
    'Over the past nine years across Zurich, London, and Tokyo, I have partnered with founders, luxury houses, and engineering teams to bridge industrial precision with expressive digital storytelling. My work treats every pixel, shader, and transition as physical material—calibrated for emotional resonance and measurable commercial velocity.',
  philosophy:
    'Restraint is the sharpest instrument in digital craft. When light, geometry, and motion share a single discipline, software stops feeling synthetic and begins feeling inevitable.',
};

export const ABOUT_STATS: StatItem[] = [
  {
    id: 'years',
    value: 9,
    suffix: '+',
    label: 'Years of Practice',
    context: 'Zurich, London & Tokyo',
  },
  {
    id: 'products',
    value: 48,
    suffix: '',
    label: 'Shipped Flagships',
    context: 'Web, Spatial & Identity',
  },
  {
    id: 'awards',
    value: 14,
    suffix: '',
    label: 'Awwwards & FWA',
    context: 'SOTD & Developer Awards',
  },
  {
    id: 'impact',
    value: 1.4,
    suffix: 'B',
    label: 'Client Valuation (€)',
    context: 'Across Venture Partners',
  },
];

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'ui-ux',
    index: '01.',
    title: 'UI/UX Design',
    subtitle: 'Human-Centered Systems',
    description:
      'High-density product architecture, multi-surface design systems, and frictionless interaction flows engineered for clarity at scale.',
    capabilities: ['Design Systems', 'Information Architecture', 'Interactive Prototyping'],
    metric: '40+ Enterprise & Consumer Products',
  },
  {
    id: 'graphic-design',
    index: '02.',
    title: 'Graphic Design',
    subtitle: 'Editorial Typography & Print',
    description:
      'Swiss-rooted typographic hierarchies, exhibition monographs, kinetic posters, and art direction driven by disciplined grid mathematics.',
    capabilities: ['Editorial Grids', 'Custom Type Direction', 'Campaign Key Visuals'],
    metric: 'Featured in Objects & Slanted',
  },
  {
    id: 'brand-identity',
    index: '03.',
    title: 'Brand Identity',
    subtitle: 'Visual & Tactile Worlds',
    description:
      'Complete brand architecture from positioning and logomark geometry to physical packaging, material specs, and sonic direction.',
    capabilities: ['Visual Identity', 'Packaging Systems', 'Brand Guidelines'],
    metric: '18 Global Rebrands Shipped',
  },
  {
    id: 'web-design',
    index: '04.',
    title: 'Web Design',
    subtitle: 'Awwwards-Caliber Flagships',
    description:
      'Bespoke interactive narratives pairing editorial storytelling, smooth scroll choreography, and sub-second performance.',
    capabilities: ['Creative Direction', 'Responsive Flagships', 'Conversion UX'],
    metric: '8× Site of the Day Winner',
  },
  {
    id: '3d-design',
    index: '05.',
    title: '3D Design',
    subtitle: 'Real-Time WebGL & PBR Craft',
    description:
      'Procedural geometry, bespoke GLSL shaders, studio lighting rigs, and real-time interactive product viewports inside the browser.',
    capabilities: ['Three.js & WebGL', 'Custom Shaders', 'Hard-Surface Modeling'],
    metric: '60fps Across Desktop & Mobile',
  },
  {
    id: 'motion-graphics',
    index: '06.',
    title: 'Motion Graphics',
    subtitle: 'Kinetic Choreography',
    description:
      'Physics-informed micro-interactions, GSAP timeline storytelling, and sculptural launch films that give static systems physical weight.',
    capabilities: ['GSAP ScrollTrigger', 'Launch Films', 'Micro-Interactions'],
    metric: 'Sub-16ms Frame Pacing',
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'aether-audio',
    index: '01',
    title: 'Aether Acoustic Monolith',
    client: 'Aether Acoustics AG',
    category: '3D & Spatial',
    disciplineLine: 'Spatial WebGL · Industrial UI · Brand Direction',
    year: '2026',
    location: 'Zurich, CH',
    image: '/src/assets/images/project_aether_audio_1796450923086.jpg',
    imageAlt:
      'Sculptural brushed anodized aluminum and smoked glass Aether spatial audio speaker monolith on dark basalt stone',
    shortDescription:
      'An interactive 3D flagship and companion acoustic calibration app for a Swiss sculptural spatial audio monolith.',
    challenge:
      'Aether needed to launch a €18,000 architectural speaker online while preserving the visceral materiality of bead-blasted aluminum and acoustic glass.',
    solution:
      'Built a real-time WebGL acoustic chamber allowing collectors to inspect exploded transducer layers, test room dispersion rays, and reserve bespoke anodized editions.',
    deliverables: [
      'Real-Time Three.js Product Configurator',
      'iOS Spatial Calibration Interface',
      'Global Launch Identity & Film',
    ],
    outcomes: [
      { label: 'Pre-Order Sellout', value: '72 hrs' },
      { label: 'Avg. Session Dwell', value: '5m 40s' },
      { label: 'Recognition', value: 'Awwwards SOTD' },
    ],
    palette: ['#080808', '#64748B', '#2563EB', '#E2E8F0'],
  },
  {
    id: 'vespera-gt',
    index: '02',
    title: 'Vespera Autonomous GT',
    client: 'Vespera Mobility',
    category: 'Digital Product',
    disciplineLine: 'Automotive HMI · Spatial OS · Motion System',
    year: '2026',
    location: 'Munich, DE',
    image: '/src/assets/images/project_vespera_mobility_1796450923367.jpg',
    imageAlt:
      'Futuristic matte obsidian autonomous electric grand tourer interior cockpit with ultra-minimal holographic glass dashboard',
    shortDescription:
      'End-to-end cockpit HMI and panoramic windshield HUD architecture for a next-generation autonomous grand tourer.',
    challenge:
      'Eliminate dashboard visual clutter while communicating autonomous LiDAR confidence, energy telemetry, and manual override states in under 150ms.',
    solution:
      'Designed a calm, low-luminance obsidian interface system with precision electric-blue trajectory vectors and adaptive typographic hierarchy across driving modes.',
    deliverables: [
      'In-Vehicle Cockpit Design System',
      'Panoramic AR HUD Motion Language',
      'Interactive Hardware Rig Prototype',
    ],
    outcomes: [
      { label: 'Cognitive Load Drop', value: '-42%' },
      { label: 'Glance Comprehension', value: '0.38s' },
      { label: 'Production Fleet', value: '2027 GT' },
    ],
    palette: ['#06080D', '#1E293B', '#3B82F6', '#F8FAFC'],
  },
  {
    id: 'solstice-calibre',
    index: '03',
    title: 'Solstice Calibre 01',
    client: 'Maison Solstice Genève',
    category: 'Web Architecture',
    disciplineLine: 'Haute Horlogerie Digital Atelier · WebGL',
    year: '2025',
    location: 'Geneva, CH',
    image: '/src/assets/images/project_solstice_horology_1796450923882.jpg',
    imageAlt:
      'Macro editorial photograph of a skeletonized brushed titanium mechanical wristwatch resting on dark slate surface',
    shortDescription:
      'A collector-grade digital atelier showcasing a skeletonized grade-5 titanium tourbillon through macro cinema and scroll choreography.',
    challenge:
      'Translate centuries of Geneva micro-mechanical watchmaking into a modern digital flagship without relying on dated luxury clichés.',
    solution:
      'Paired razor-sharp macro photography with scroll-synced escapement anatomy overlays, acoustic ticking synthesis, and private salon appointment booking.',
    deliverables: [
      'Editorial Web Flagship',
      'Private Collector Allocation Portal',
      'Macro Art Direction & Typography',
    ],
    outcomes: [
      { label: 'Salon Requests', value: '+215%' },
      { label: 'Edition Allocated', value: '50 / 50' },
      { label: 'Recognition', value: 'FWA of the Day' },
    ],
    palette: ['#090A0C', '#475569', '#1D4ED8', '#CBD5E1'],
  },
  {
    id: 'kuro-pavilion',
    index: '04',
    title: 'Kuro Architectural Pavilion',
    client: 'Kuro Foundation',
    category: 'Web Architecture',
    disciplineLine: 'Cultural Platform · Spatial Archive · Direction',
    year: '2025',
    location: 'Kyoto, JP',
    image: '/src/assets/images/project_kuro_architecture_1796450924429.jpg',
    imageAlt:
      'Brutalist dark concrete and floor-to-ceiling glass contemporary art gallery pavilion at dusk with monolith installation',
    shortDescription:
      'Digital monograph, spatial exhibition map, and ticketing architecture for a brutalist concrete art pavilion in Kyoto.',
    challenge:
      'Create an online archive that mirrors the quiet architectural rhythm of poured concrete, twilight glass, and site-specific light sculptures.',
    solution:
      'Engineered an atmospheric dark-mode exhibition platform featuring horizontal gallery rooms, ambient audio spatialization, and instant timed-entry booking.',
    deliverables: [
      'Digital Exhibition Platform',
      'Wayfinding & Editorial System',
      'Interactive Spatial Floorplan',
    ],
    outcomes: [
      { label: 'Online Ticket Share', value: '88%' },
      { label: 'Annual Visitors', value: '140K+' },
      { label: 'Recognition', value: 'Typewolf Featured' },
    ],
    palette: ['#08090C', '#334155', '#2563EB', '#E2E8F0'],
  },
  {
    id: 'obsidian-aurum',
    index: '05',
    title: 'Obsidian & Aurum Botanicals',
    client: 'Atelier Obsidian Paris',
    category: 'Brand Identity',
    disciplineLine: 'Brand Identity · Packaging · E-Commerce Flagship',
    year: '2024',
    location: 'Paris, FR',
    image: '/src/assets/images/project_monolith_brand_1796450924027.jpg',
    imageAlt:
      'Sculpted matte black obsidian and brushed chrome skincare and fragrance vessels arranged geometrically on dark stone',
    shortDescription:
      'Complete brand architecture, industrial vessel design, and editorial commerce experience for a Parisian sculptural fragrance house.',
    challenge:
      'Carve out a stark architectural identity in a saturated beauty market dominated by pastel minimalism and serif clichés.',
    solution:
      'Developed custom turned-aluminum and matte-obsidian vessels paired with a tactile digital flagship built around scent-note frequency visualizers.',
    deliverables: [
      'Brand Strategy & Naming System',
      'Structural Vessel & Packaging Design',
      'Headless Flagship Storefront',
    ],
    outcomes: [
      { label: 'Launch Conversion', value: '4.9%' },
      { label: 'Wholesale Doors', value: '32 Global' },
      { label: 'Recognition', value: 'D&AD Graphite' },
    ],
    palette: ['#0A0A0B', '#52525B', '#3B82F6', '#F4F4F5'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'research',
    number: '01',
    title: 'Research',
    duration: 'Week 01',
    summary:
      'Cultural auditing, stakeholder interviews, competitive whitespace mapping, and behavioral telemetry analysis to establish undeniable product truth.',
    deliverables: ['Audience Archetypes', 'Category Audit', 'Opportunity Thesis'],
    craftFocus: 'Uncovering the unspoken emotional tension behind the product.',
  },
  {
    id: 'strategy',
    number: '02',
    title: 'Strategy',
    duration: 'Week 02',
    summary:
      'Distilling insights into a sharp creative direction, narrative arc, information hierarchy, and technical feasibility blueprint.',
    deliverables: ['Creative Positioning', 'Content Architecture', 'Motion & 3D Spec'],
    craftFocus: 'Defining a single governing visual idea that scales effortlessly.',
  },
  {
    id: 'wireframing',
    number: '03',
    title: 'Wireframing',
    duration: 'Week 03',
    summary:
      'Low-latency spatial prototyping of user flows, responsive grid rhythms, and scroll choreography before committing a single pixel of surface polish.',
    deliverables: ['Interactive Flow Maps', 'Grid Blueprints', 'UX Stress Tests'],
    craftFocus: 'Validating ergonomics and pacing before aesthetic ornamentation.',
  },
  {
    id: 'visual-design',
    number: '04',
    title: 'Visual Design',
    duration: 'Weeks 04–05',
    summary:
      'Crafting bespoke typographic systems, dark-luxury surface contrast, art-directed imagery, and custom 3D materiality in Figma and Blender.',
    deliverables: ['Design Token System', 'High-Fidelity Screens', '3D & Shader Lookdev'],
    craftFocus: 'Optical balance, tactile depth, and unmistakable brand signature.',
  },
  {
    id: 'development',
    number: '05',
    title: 'Development',
    duration: 'Weeks 06–08',
    summary:
      'Production TypeScript engineering with React, Three.js, and GSAP ScrollTrigger—tuned for 60fps compositor performance and WCAG contrast.',
    deliverables: ['Production Codebase', 'WebGL & GSAP Motion', 'Performance Telemetry'],
    craftFocus: 'Zero jank, deterministic states, and pixel-faithful execution.',
  },
  {
    id: 'final-delivery',
    number: '06',
    title: 'Final Delivery',
    duration: 'Week 09',
    summary:
      'Cross-device QA, accessibility verification, documentation handoff, and launch stewardship to ensure the shipped product exceeds the prototype.',
    deliverables: ['QA & Lighthouse Audit', 'Design System Docs', 'Launch Stewardship'],
    craftFocus: 'Seamless transition from studio craft to live global scale.',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'exp-1',
    period: '2023 — Present',
    role: 'Founder & Principal Creative Director',
    studio: 'Studio Alexander Davies',
    location: 'Zurich & Tokyo',
    summary:
      'Leading an independent multidisciplinary practice partnering directly with founders and luxury maisons on flagship digital products, WebGL experiences, and brand systems.',
    highlights: [
      '8× Awwwards Site of the Day & Developer Awards',
      'Directed flagship launches totaling €1.4B+ in client valuation',
    ],
  },
  {
    id: 'exp-2',
    period: '2021 — 2023',
    role: 'Design Director, Spatial & Interactive',
    studio: 'Kinetix Atelier',
    location: 'Zurich, Switzerland',
    summary:
      'Spearheaded the 3D web and automotive HMI division, uniting industrial designers and creative technologists into a single integrated craft unit.',
    highlights: [
      'Grew interactive division revenue by 240% in 24 months',
      'Built proprietary WebGL design-to-shader pipeline',
    ],
  },
  {
    id: 'exp-3',
    period: '2019 — 2021',
    role: 'Senior Digital Product Designer',
    studio: 'Monolith Digital',
    location: 'London, United Kingdom',
    summary:
      'Architected flagship fintech, cultural, and hardware commerce platforms with a focus on typographic rigor and motion choreography.',
    highlights: [
      'D&AD Graphite Pencil for Digital Design Craft',
      'Shipped 14 enterprise & consumer design systems',
    ],
  },
  {
    id: 'exp-4',
    period: '2017 — 2019',
    role: 'Interactive & Motion Designer',
    studio: 'Studio Nakamura',
    location: 'Tokyo, Japan',
    summary:
      'Crafted kinetic identity systems, exhibition installations, and bespoke editorial websites for contemporary architecture and fashion institutions.',
    highlights: [
      'FWA of the Day for Kyoto Biennial Digital Archive',
      'Mentored junior designers in Swiss-Japanese grid systems',
    ],
  },
];

export const SOCIAL_LINKS = [
  { label: 'Awwwards', href: 'https://www.awwwards.com' },
  { label: 'Behance', href: 'https://www.behance.net' },
  { label: 'Dribbble', href: 'https://dribbble.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  { label: 'X / Twitter', href: 'https://x.com' },
];
