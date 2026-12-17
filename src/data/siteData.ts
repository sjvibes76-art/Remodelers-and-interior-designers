import type { DesignStyleId } from '../utils/remodelLogic';

/**
 * ============================================================================
 * CENTRALIZED BRAND & CONTENT DATA FILE
 * Replace any placeholder values below (brand name, phone, email, address,
 * social URLs, services, projects, reviews, and blog posts) to customize
 * the entire website from one place.
 * ============================================================================
 */

export const IMAGES = {
  kitchenEditorial: '/src/assets/images/hero_kitchen_editorial_1797534590018.jpg',
  bathroomSpa: '/src/assets/images/hero_bathroom_spa_1797534589392.jpg',
  livingArchitectural: '/src/assets/images/hero_living_architectural_1797534589756.jpg',
  founderStudio: '/src/assets/images/founder_designer_studio_1797534590309.jpg',
  beforeKitchen: '/src/assets/images/project_before_kitchen_1797534590369.jpg',
  moodboardFlatlay: '/src/assets/images/interior_moodboard_flatlay_1797534591093.jpg',
};

export const BRAND_INFO = {
  // REPLACE WITH YOUR BUSINESS NAME
  name: 'Alder & Arch',
  legalName: 'Alder & Arch Design-Build LLC',
  tagline: 'Designed Around You. Built to Last.',
  cityState: 'Austin, TX',
  serviceRegionSummary: 'Austin, TX and surrounding Hill Country communities',
  phoneDisplay: '(555) 123-4567',
  phoneHref: 'tel:+15551234567',
  smsHref: 'sms:+15551234567',
  email: 'hello@alderandarch.com',
  emailHref: 'mailto:hello@alderandarch.com',
  addressLine1: '2410 South Lamar Blvd, Suite 120',
  addressCityStateZip: 'Austin, TX 78704',
  fullAddress: '2410 South Lamar Blvd, Suite 120, Austin, TX 78704',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=2410+South+Lamar+Blvd+Suite+120+Austin+TX+78704',
  hours: 'Mon–Fri 9:00 AM – 6:00 PM · Sat by appointment',
  hoursShort: 'Mon–Fri 9am–6pm | Sat by Appt',
  licenseNumber: 'TX-DB #482910',
  credentialsLine: 'Licensed, Insured & Bonded · License #TX-DB-482910',
  warrantyLabel: '2-Year Workmanship Warranty',
  founderName: 'Claire Bennett, NCIDQ',
  founderRole: 'Founder & Principal Designer',
  foundedYear: 2014,
};

export const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/alderandarchdesign',
    handle: '@alderandarchdesign',
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/alderandarchdesign',
    handle: 'Alder & Arch Design-Build',
  },
  {
    name: 'Pinterest',
    url: 'https://www.pinterest.com/alderandarchdesign',
    handle: 'Alder & Arch Boards',
  },
  {
    name: 'Houzz',
    url: 'https://www.houzz.com/pro/alderandarch',
    handle: 'Best of Houzz Pro',
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@alderandarchdesign',
    handle: 'Studio Walkthroughs',
  },
  {
    name: 'Google Business',
    url: 'https://www.google.com/maps/search/?api=1&query=Alder+%26+Arch+Design+Build+Austin+TX',
    handle: '5.0 Google Rating',
  },
];

export const HERO_SLIDES = [
  {
    id: 'slide-kitchen',
    image: IMAGES.kitchenEditorial,
    alt: 'Custom rift-sawn white oak and olive island kitchen remodel in Austin',
    location: 'Zilker Residence · Kitchen & Butler Pantry',
    headline: 'Designed Around You. Built to Last.',
    subtext:
      'Integrated residential architecture, interior design, and master craftsmanship under one fixed-price roof in Austin, TX.',
  },
  {
    id: 'slide-bath',
    image: IMAGES.bathroomSpa,
    alt: 'Spa primary bathroom remodel with sculpted stone soaking tub and fluted oak vanity',
    location: 'Westlake Hills · Primary Bath Sanctuary',
    headline: 'Timeless Spaces Crafted Without Surprises.',
    subtext:
      'From photorealistic 3D design renderings to final permit sign-off, every detail is scheduled, priced, and managed for you.',
  },
  {
    id: 'slide-living',
    image: IMAGES.livingArchitectural,
    alt: 'Whole-home living room renovation with vaulted oak ceiling and plaster fireplace',
    location: 'Tarrytown · Whole-Home Architectural Remodel',
    headline: 'Where Editorial Taste Meets Structural Rigor.',
    subtext:
      'Thoughtful floor plans, natural materials, and a dedicated project manager keeping your home clean and on schedule.',
  },
];

export const TRUST_POINTS = [
  'Licensed, Bonded & Insured',
  'Fixed-Price Contracts',
  '3D Design Included',
  '2-Year Workmanship Warranty',
  'Dedicated Project Manager',
];

export const COMPANY_COUNTERS = [
  { value: 340, suffix: '+', label: 'Projects Completed' },
  { value: 185, suffix: '+', label: 'Verified 5-Star Reviews' },
  { value: 12, suffix: ' yrs', label: 'Serving Central Texas' },
  { value: 19, suffix: '', label: 'Design & Craft Awards' },
];

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Remodeling' | 'Interior Design';
  summary: string;
  heroImage: string;
  priceRange: string;
  startingAt: string;
  timeline: string;
  included: string[];
  processSteps: { title: string; detail: string }[];
  faqs: { q: string; a: string }[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'kitchen-remodeling',
    title: 'Kitchen Remodeling',
    shortTitle: 'Kitchens',
    category: 'Remodeling',
    summary:
      'Custom cabinetry, structural wall openings, natural stone islands, and tailored lighting engineered for daily cooking and effortless hosting.',
    heroImage: IMAGES.kitchenEditorial,
    priceRange: '$35,000 – $145,000+',
    startingAt: 'From $35,000',
    timeline: '7 – 12 Weeks',
    included: [
      'Architectural space planning & load-bearing beam engineering',
      '3D photorealistic renderings & cabinet elevation drawings',
      'Custom or semi-custom inset/overlay cabinetry installation',
      'Quartzite, marble, or soapstone countertop fabrication',
      'Plumbing, dedicated circuit electrical & recessed lighting',
      'City permits, inspections & 2-Year Workmanship Warranty',
    ],
    processSteps: [
      { title: 'Measured Survey & Wish List', detail: 'Laser measurements and culinary workflow audit.' },
      { title: '3D Layout & Finish Curation', detail: 'Approve cabinet profiles, slabs, tile, and hardware.' },
      { title: 'Fixed-Price Permit Set', detail: 'Itemized scope, locked schedule, and permit filing.' },
      { title: 'Dust-Controlled Build', detail: 'Zip-wall containment, HEPA air scrubbers, weekly updates.' },
    ],
    faqs: [
      {
        q: 'Can we stay in our home during a kitchen remodel?',
        a: 'Yes. Most clients set up a temporary kitchenette with a microwave, coffee station, and utility sink while we seal off the work zone with dust barriers.',
      },
      {
        q: 'Do you handle load-bearing wall removal?',
        a: 'Yes. Our licensed structural engineers stamp recessed flush-beam drawings and we manage full City of Austin permitting.',
      },
    ],
  },
  {
    slug: 'bathroom-remodeling',
    title: 'Bathroom Remodeling',
    shortTitle: 'Bathrooms',
    category: 'Remodeling',
    summary:
      'Curbless walk-in showers, sculpted soaking tubs, custom fluted vanities, and precision Schluter waterproofing built to endure decades.',
    heroImage: IMAGES.bathroomSpa,
    priceRange: '$15,000 – $68,000+',
    startingAt: 'From $15,000',
    timeline: '4 – 8 Weeks',
    included: [
      'Complete wet-area waterproofing & flood-tested shower pans',
      'Custom oak or painted hardwood vanity with stone top',
      'Handmade zellige, porcelain, or marble tile installation',
      'Thermostatic shower valves, heated floors & ventilation',
      'Custom frameless tempered glass enclosures & mirrors',
    ],
    processSteps: [
      { title: 'Plumbing & Spatial Audit', detail: 'Evaluate drain lines, natural light, and storage.' },
      { title: 'Material & Fixture Spec', detail: 'Select tile layouts, plumbing trim, and stone slabs.' },
      { title: 'Rough-In & Waterproofing', detail: 'Inspect concealed plumbing and full membrane flood test.' },
      { title: 'Tile Artistry & Trim', detail: 'Precision mitered edges, brass fixtures, and glass install.' },
    ],
    faqs: [
      {
        q: 'How do you prevent shower leaks and tile cracking?',
        a: 'Every shower receives a continuous sealed waterproofing membrane, uncoupling mat under floor tile, and a documented 24-hour flood test before tile is set.',
      },
      {
        q: 'Can you convert a tub alcove into a curbless walk-in shower?',
        a: 'Yes, by recessing the subfloor joists where framing permits so water drains smoothly without a raised curb.',
      },
    ],
  },
  {
    slug: 'whole-home-renovation',
    title: 'Whole-Home Renovation',
    shortTitle: 'Whole-Home',
    category: 'Remodeling',
    summary:
      'Cohesive multi-room transformations uniting architectural flow, wide-plank hardwood flooring, plaster finishes, millwork, and mechanical upgrades.',
    heroImage: IMAGES.livingArchitectural,
    priceRange: '$125,000 – $480,000+',
    startingAt: 'From $125,000',
    timeline: '14 – 26 Weeks',
    included: [
      'Comprehensive architectural floor plan reconfiguration',
      'Structural framing, roof tie-ins, and window/door replacement',
      'Coordinated kitchen, baths, mudroom, and living spaces',
      'HVAC, electrical panel, and PEX whole-home repipe upgrades',
      'Custom built-ins, fireplace surrounds, and interior doors',
    ],
    processSteps: [
      { title: 'Architectural Feasibility', detail: 'Zoning, structural evaluation, and target budget alignment.' },
      { title: 'Unified Design Concept', detail: 'Whole-home material palette and 3D interior walkthrough.' },
      { title: 'Permitting & Phased Schedule', detail: 'Gantt schedule with milestone transparency.' },
      { title: 'Turnkey Craftsmanship', detail: 'Coordinated trades led daily by one project manager.' },
    ],
    faqs: [
      {
        q: 'How are multi-room renovations priced?',
        a: 'We deliver a transparent fixed-price contract after design and engineering are complete—no open-ended cost-plus surprises.',
      },
    ],
  },
  {
    slug: 'basement-finishing',
    title: 'Basement & Lower-Level Finishing',
    shortTitle: 'Basements',
    category: 'Remodeling',
    summary:
      'Turn underused square footage into warm guest suites, media lounges, home gyms, or temperature-controlled wine rooms.',
    heroImage: IMAGES.livingArchitectural,
    priceRange: '$45,000 – $120,000+',
    startingAt: 'From $45,000',
    timeline: '8 – 14 Weeks',
    included: [
      'Moisture mitigation, subfloor insulation & vapor barriers',
      'Acoustic ceiling soundproofing & egress window installation',
      'Custom wet bars, kitchenette cabinetry & full guest baths',
      'Layered recessed lighting, wall sconces & low-voltage media wiring',
    ],
    processSteps: [
      { title: 'Moisture & Egress Assessment', detail: 'Verify drainage, ceiling height, and code exits.' },
      { title: 'Zone Planning', detail: 'Balance lounge, guest suite, and storage zones.' },
      { title: 'MEP & Sound Insulation', detail: 'Quiet mechanical routing and acoustic batts.' },
      { title: 'Warm Architectural Finishes', detail: 'Flooring, trim, cabinetry, and lighting.' },
    ],
    faqs: [
      {
        q: 'Do basement bedrooms require an egress window?',
        a: 'Yes, building code requires an operable egress window or walk-out exit for any legal sleeping room.',
      },
    ],
  },
  {
    slug: 'home-additions',
    title: 'Additions & ADUs',
    shortTitle: 'Additions',
    category: 'Remodeling',
    summary:
      'Seamless primary suite wings, expanded family rooms, and detached guest casitas designed to look original to your home.',
    heroImage: IMAGES.kitchenEditorial,
    priceRange: '$95,000 – $320,000+',
    startingAt: 'From $95,000',
    timeline: '12 – 22 Weeks',
    included: [
      'Site survey, impervious cover checks & setback compliance',
      'Engineered foundation, framing & matching exterior facade',
      'Roofline tie-ins, high-efficiency windows & spray foam insulation',
      'Complete interior build-out integrated with existing HVAC/electrical',
    ],
    processSteps: [
      { title: 'Zoning & Lot Study', detail: 'Confirm setbacks, tree ordinances, and HOA rules.' },
      { title: 'Architectural & Structural Set', detail: 'Exterior elevations matching your architecture.' },
      { title: 'Foundation & Shell', detail: 'Slab or pier-and-beam, framing, and weatherproofing.' },
      { title: 'Interior Integration', detail: 'Seamless flooring and trim transitions.' },
    ],
    faqs: [
      {
        q: 'Will the addition look seamlessly matched to our existing home?',
        a: 'Yes. We match roof pitches, brick or stucco textures, window proportions, and interior trim profiles so nothing feels tacked on.',
      },
    ],
  },
  {
    slug: 'interior-design',
    title: 'Full-Service Interior Design',
    shortTitle: 'Interior Design',
    category: 'Interior Design',
    summary:
      'Material specification, architectural finishes, custom window treatments, lighting, and layered furnishings curated to feel collected over time.',
    heroImage: IMAGES.moodboardFlatlay,
    priceRange: '$6,500 – $45,000+',
    startingAt: 'From $6,500',
    timeline: '4 – 16 Weeks',
    included: [
      'Complete finish schedules (paint, stone, tile, flooring, plumbing)',
      'Custom millwork elevations & built-in cabinetry design',
      'To-the-trade furniture, rug, textile & lighting procurement',
      'White-glove installation, art hanging & editorial styling day',
    ],
    processSteps: [
      { title: 'Discovery & Lifestyle Brief', detail: 'How your family lives, hosts, and relaxes.' },
      { title: 'Concept & Mood Boards', detail: 'Tactile material trays and room palettes.' },
      { title: 'Trade Procurement', detail: 'Purchasing, warehousing, and quality inspection.' },
      { title: 'Reveal & Styling Day', detail: 'Every sofa, lamp, and drape placed to perfection.' },
    ],
    faqs: [
      {
        q: 'Can we hire you for interior design without structural remodeling?',
        a: 'Yes. Our standalone Interior Design studio works on furnishing, styling, and finish refreshes across Texas and nationwide via E-Design.',
      },
    ],
  },
  {
    slug: 'space-planning',
    title: 'Space Planning & 3D Visualization',
    shortTitle: 'Space Planning',
    category: 'Interior Design',
    summary:
      'See your new layout in realistic 3D before a single wall moves—solving traffic flow, sightlines, furniture scale, and storage.',
    heroImage: IMAGES.founderStudio,
    priceRange: '$2,800 – $9,500',
    startingAt: 'From $2,800',
    timeline: '2 – 4 Weeks',
    included: [
      'As-built laser floor plan documentation',
      '2–3 alternative architectural layout concepts',
      'Photorealistic 3D camera views & lighting simulation',
      'Furniture placement & traffic clearance verification',
    ],
    processSteps: [
      { title: 'Laser Site Measure', detail: 'Accurate digital model of existing walls and windows.' },
      { title: 'Flow & Sightline Options', detail: 'Compare island sizes, door swings, and seating.' },
      { title: '3D Walkthrough Review', detail: 'Refine millwork, arches, and lighting in studio.' },
    ],
    faqs: [
      {
        q: 'Are 3D renderings included in Design + Build contracts?',
        a: 'Yes! Every Design + Build project includes full 3D renderings at no extra surcharge.',
      },
    ],
  },
  {
    slug: 'furniture-decor-styling',
    title: 'Furniture & Decor Styling',
    shortTitle: 'Furniture & Styling',
    category: 'Interior Design',
    summary:
      'Bespoke upholstery, vintage accents, custom drapery, and cohesive color stories that make newly remodeled rooms feel unmistakably yours.',
    heroImage: IMAGES.livingArchitectural,
    priceRange: '$4,500 – $32,000+',
    startingAt: 'From $4,500',
    timeline: '4 – 10 Weeks',
    included: [
      'Custom-sized upholstery, performance fabrics & area rugs',
      'Custom linen drapery, woven shades & brass hardware',
      'Curated artwork framing, ceramics & sculptural lighting',
      'Single-day delivery coordination & final styling',
    ],
    processSteps: [
      { title: 'Room Inventory & Palette', detail: 'Integrate heirloom pieces with new investments.' },
      { title: 'Sourcing & Sample Approval', detail: 'Touch linen, boucle, wood, and brass swatches.' },
      { title: 'White-Glove Install', detail: 'Assembly, steaming, and effortless finishing touches.' },
    ],
    faqs: [
      {
        q: 'Do you pass along trade discounts or offer transparent pricing?',
        a: 'Yes, we provide clear itemized furnishing proposals with guaranteed transparent pricing and white-glove freight management.',
      },
    ],
  },
];

export interface ProjectCaseStudy {
  slug: string;
  id: string;
  title: string;
  neighborhood: string;
  category: 'Kitchen' | 'Bathroom' | 'Living Room' | 'Basement' | 'Whole Home' | 'Exterior';
  beforeImage: string;
  afterImage: string;
  galleryImages: { src: string; caption: string }[];
  timeline: string;
  budgetRange: string;
  sqft: string;
  summary: string;
  clientGoals: string[];
  challenges: string[];
  materialsUsed: string[];
  testimonial: {
    quote: string;
    author: string;
    location: string;
  };
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'zilker-oak-arch-kitchen',
    id: 'proj-zilker-kitchen',
    title: 'Zilker White Oak & Olive Island Kitchen',
    neighborhood: 'Zilker · Austin, TX',
    category: 'Kitchen',
    beforeImage: IMAGES.beforeKitchen,
    afterImage: IMAGES.kitchenEditorial,
    galleryImages: [
      { src: IMAGES.kitchenEditorial, caption: 'Rift-sawn white oak cabinetry with sage-olive island and plaster hood' },
      { src: IMAGES.moodboardFlatlay, caption: 'Original stone, brass, and linen material palette' },
      { src: IMAGES.beforeKitchen, caption: 'Existing 1990s cramped peninsula layout prior to structural opening' },
    ],
    timeline: '10 Weeks',
    budgetRange: '$88,000 – $96,000',
    sqft: '340 sq ft',
    summary:
      'Removed a compartmentalized peninsula wall to introduce an 11-foot honed Taj Mahal quartzite island, arched limewash hood, and steel-framed garden doors.',
    clientGoals: [
      'Open sightlines between the kitchen, backyard patio, and dining table',
      'Create seating for four without obstructing the main cooking triangle',
      'Replace honey oak and fluorescent box lighting with warm natural light',
    ],
    challenges: [
      'Relocating a main plumbing stack and structural header into the ceiling joist cavity',
      'Color-matching custom olive island lacquer against warm north-facing light',
    ],
    materialsUsed: [
      'Rift-sawn white oak inset cabinetry with unlacquered brass latches',
      'Honed Taj Mahal quartzite slabs with mitered 2-inch edge profile',
      'Hand-troweled limewash plaster range hood & antique brass dome pendants',
      '7-inch European white oak wide-plank flooring',
    ],
    testimonial: {
      quote:
        'Seeing the 3D renderings gave us total confidence before demo day. Our project manager hit every milestone, and the arched plaster hood feels like the heart of our home.',
      author: 'Hannah & David Morales',
      location: 'Zilker, Austin TX',
    },
  },
  {
    slug: 'westlake-travertine-primary-bath',
    id: 'proj-westlake-bath',
    title: 'Westlake Sculpted Stone Spa Bath',
    neighborhood: 'Westlake Hills · Austin, TX',
    category: 'Bathroom',
    beforeImage: IMAGES.beforeKitchen,
    afterImage: IMAGES.bathroomSpa,
    galleryImages: [
      { src: IMAGES.bathroomSpa, caption: 'Freestanding carved limestone tub, zellige tile, and fluted oak vanity' },
      { src: IMAGES.moodboardFlatlay, caption: 'Zellige, travertine, and brushed brass plumbing specification' },
    ],
    timeline: '7 Weeks',
    budgetRange: '$48,000 – $56,000',
    sqft: '210 sq ft',
    summary:
      'Transformed a dated corner jetted-tub layout into a sunlit limestone sanctuary with handmade cream zellige walls, fluted oak millwork, and radiant heated floors.',
    clientGoals: [
      'Replace a bulky built-in whirlpool deck with a sculptural soaking tub',
      'Maximize double-vanity drawer storage without crowding the window',
      'Achieve serene acoustic quiet and warm morning light',
    ],
    challenges: [
      'Reinforcing floor joists to support the 650-lb solid stone soaking tub',
      'Installing wall-mounted brass faucets inside an insulated exterior plumbing wall',
    ],
    materialsUsed: [
      '2x6 handmade Moroccan zellige ceramic wall tile in warm alabaster',
      'Custom vertical fluted white oak vanity with honed Carrara marble top',
      'Arched solid brass mirrors and wall-mount thermostatic valves',
    ],
    testimonial: {
      quote:
        'Alder & Arch kept the rest of our upstairs spotless and finished three days ahead of our anniversary deadline. It genuinely feels like a boutique hotel every morning.',
      author: 'Rachel & Thomas Greer',
      location: 'Westlake Hills, TX',
    },
  },
  {
    slug: 'tarrytown-arched-living-renovation',
    id: 'proj-tarrytown-living',
    title: 'Tarrytown Vaulted Arch Whole-Home',
    neighborhood: 'Tarrytown · Austin, TX',
    category: 'Whole Home',
    beforeImage: IMAGES.beforeKitchen,
    afterImage: IMAGES.livingArchitectural,
    galleryImages: [
      { src: IMAGES.livingArchitectural, caption: 'Vaulted white oak tongue-and-groove ceiling and limewash hearth' },
      { src: IMAGES.kitchenEditorial, caption: 'Connected open kitchen and dining sightline through new archway' },
    ],
    timeline: '18 Weeks',
    budgetRange: '$215,000 – $240,000',
    sqft: '2,450 sq ft',
    summary:
      'Reimagined a 1978 ranch home by vaulting the living room ceiling, framing a plaster arched passage to the dining room, and refinishing every surface in natural timber and limewash.',
    clientGoals: [
      'Raise low 8-foot popcorn ceilings to capture natural afternoon light',
      'Unify living, dining, and kitchen spaces with consistent flooring and millwork',
      'Incorporate durable, kid- and pet-friendly linen upholstery and stone surfaces',
    ],
    challenges: [
      'Re-engineering roof rafters with concealed steel ridge beams to create the vault',
      'Relocating attic HVAC trunk lines while maintaining ceiling height',
    ],
    materialsUsed: [
      'Select-grade white oak ceiling beams and tongue-and-groove decking',
      'Hand-applied mineral limewash fireplace surround with reclaimed oak mantel',
      'Custom fluted travertine coffee table and Belgian linen sectional',
    ],
    testimonial: {
      quote:
        'Having design and construction under one roof meant we never got stuck refereeing between an architect and a contractor. Every invoice matched our fixed-price contract to the dollar.',
      author: 'Lauren & Marcus Chen',
      location: 'Tarrytown, Austin TX',
    },
  },
  {
    slug: 'barton-creek-living-suite',
    id: 'proj-barton-living',
    title: 'Barton Creek Plaster Hearth & Dining',
    neighborhood: 'Barton Creek · Austin, TX',
    category: 'Living Room',
    beforeImage: IMAGES.beforeKitchen,
    afterImage: IMAGES.livingArchitectural,
    galleryImages: [
      { src: IMAGES.livingArchitectural, caption: 'Plaster hearth, arched transition, and custom dining millwork' },
    ],
    timeline: '9 Weeks',
    budgetRange: '$64,000 – $72,000',
    sqft: '680 sq ft',
    summary:
      'Added architectural depth with a sculpted fireplace surround, custom dining hutch, and curated furniture and textile package.',
    clientGoals: [
      'Replace dated red brick fireplace with calm mineral plaster',
      'Curate heirloom-quality seating and dining pieces ready for family holidays',
    ],
    challenges: [
      'Integrating concealed television cabling and audio inside solid plaster framing',
    ],
    materialsUsed: [
      'Mineral limewash plaster',
      'Woven cane dining chairs & white oak trestle table',
      'Terracotta & olive Belgian linen pillows',
    ],
    testimonial: {
      quote:
        'The styling reveal day left us speechless. Every rug, lamp, and throw felt thoughtfully chosen for how our family actually uses the room.',
      author: 'Dr. Priya Nair',
      location: 'Barton Creek, TX',
    },
  },
  {
    slug: 'travis-heights-lower-lounge',
    id: 'proj-travis-basement',
    title: 'Travis Heights Guest Wing & Lounge',
    neighborhood: 'Travis Heights · Austin, TX',
    category: 'Basement',
    beforeImage: IMAGES.beforeKitchen,
    afterImage: IMAGES.bathroomSpa,
    galleryImages: [
      { src: IMAGES.bathroomSpa, caption: 'Lower-level guest bathroom with zellige wall tile and brass sconces' },
      { src: IMAGES.livingArchitectural, caption: 'Walk-out lower lounge with warm oak paneling' },
    ],
    timeline: '11 Weeks',
    budgetRange: '$74,000 – $85,000',
    sqft: '790 sq ft',
    summary:
      'Converted a walk-out lower level into an acoustic media lounge, custom beverage bar, and private guest bath suite.',
    clientGoals: [
      'Create an inviting multi-generational guest suite with private bath',
      'Eliminate echo and dampness with modern insulation and waterproofing',
    ],
    challenges: [
      'Trenching concrete slab for new sanitary drains and sump backup',
    ],
    materialsUsed: [
      'Engineered white oak flooring over insulated subfloor panels',
      'Handmade clay zellige tile and unlacquered brass plumbing fixtures',
    ],
    testimonial: {
      quote:
        'Our parents stay here for weeks at a time now—it feels brighter and quieter than the main floor!',
      author: 'Elena & Sam Kowalski',
      location: 'Travis Heights, TX',
    },
  },
  {
    slug: 'mueller-courtyard-addition',
    id: 'proj-mueller-exterior',
    title: 'Mueller Courtyard & Casita Addition',
    neighborhood: 'Mueller · Austin, TX',
    category: 'Exterior',
    beforeImage: IMAGES.beforeKitchen,
    afterImage: IMAGES.kitchenEditorial,
    galleryImages: [
      { src: IMAGES.kitchenEditorial, caption: 'Indoor-outdoor steel-framed doors opening onto limestone courtyard' },
    ],
    timeline: '15 Weeks',
    budgetRange: '$132,000 – $148,000',
    sqft: '520 sq ft',
    summary:
      'Connected the kitchen and dining wing to a shaded limestone patio through oversized steel-framed French doors and a vaulted covered porch.',
    clientGoals: [
      'Blur the boundary between kitchen entertaining and backyard dining',
      'Meet strict neighborhood architectural review guidelines',
    ],
    challenges: [
      'Balancing energy-code glazing efficiency with slim steel-look sightlines',
    ],
    materialsUsed: [
      'Thermally broken steel-framed patio doors',
      'Honed Texas Lueders limestone pavers',
      'Cedar tongue-and-groove porch soffits',
    ],
    testimonial: {
      quote:
        'Opening those tall doors in spring completely changed how we live in our house.',
      author: 'Jordan & Avery Park',
      location: 'Mueller, Austin TX',
    },
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'White Oak & Olive Quartzite Kitchen',
    category: 'Kitchen',
    location: 'Zilker, Austin TX',
    image: IMAGES.kitchenEditorial,
    caseStudySlug: 'zilker-oak-arch-kitchen',
    aspect: 'tall' as const,
  },
  {
    id: 'gal-2',
    title: 'Sculpted Limestone Soaking Sanctuary',
    category: 'Bathroom',
    location: 'Westlake Hills, TX',
    image: IMAGES.bathroomSpa,
    caseStudySlug: 'westlake-travertine-primary-bath',
    aspect: 'wide' as const,
  },
  {
    id: 'gal-3',
    title: 'Vaulted Oak Living & Arched Passage',
    category: 'Whole Home',
    location: 'Tarrytown, Austin TX',
    image: IMAGES.livingArchitectural,
    caseStudySlug: 'tarrytown-arched-living-renovation',
    aspect: 'tall' as const,
  },
  {
    id: 'gal-4',
    title: 'Travertine, Terracotta & Olive Swatch Tray',
    category: 'Living Room',
    location: 'South Lamar Studio',
    image: IMAGES.moodboardFlatlay,
    caseStudySlug: 'barton-creek-living-suite',
    aspect: 'square' as const,
  },
  {
    id: 'gal-5',
    title: 'Fluted Oak Double Vanity & Brass Sconces',
    category: 'Bathroom',
    location: 'Travis Heights, TX',
    image: IMAGES.bathroomSpa,
    caseStudySlug: 'travis-heights-lower-lounge',
    aspect: 'square' as const,
  },
  {
    id: 'gal-6',
    title: 'Steel-Framed Garden Door Addition',
    category: 'Exterior',
    location: 'Mueller, Austin TX',
    image: IMAGES.kitchenEditorial,
    caseStudySlug: 'mueller-courtyard-addition',
    aspect: 'wide' as const,
  },
  {
    id: 'gal-7',
    title: 'Limewash Hearth & Custom Built-Ins',
    category: 'Living Room',
    location: 'Barton Creek, TX',
    image: IMAGES.livingArchitectural,
    caseStudySlug: 'barton-creek-living-suite',
    aspect: 'tall' as const,
  },
  {
    id: 'gal-8',
    title: 'Walk-Out Lower Suite & Guest Bath',
    category: 'Basement',
    location: 'Travis Heights, TX',
    image: IMAGES.moodboardFlatlay,
    caseStudySlug: 'travis-heights-lower-lounge',
    aspect: 'square' as const,
  },
  {
    id: 'gal-9',
    title: 'Arched Plaster Hood & Brass Range Alcove',
    category: 'Kitchen',
    location: 'Tarrytown, Austin TX',
    image: IMAGES.kitchenEditorial,
    caseStudySlug: 'tarrytown-arched-living-renovation',
    aspect: 'wide' as const,
  },
  {
    id: 'gal-10',
    title: 'Custom Kitchen Material & Quartzite Board',
    category: 'Kitchen',
    location: 'Zilker, Austin TX',
    image: IMAGES.moodboardFlatlay,
    caseStudySlug: 'zilker-oak-arch-kitchen',
    aspect: 'square' as const,
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'In-Home Consultation',
    timeline: 'Week 1',
    description:
      'We walk your space, listen to how you live, assess structural opportunities, and align on a realistic target investment.',
  },
  {
    step: '02',
    title: 'Design & 3D Renderings',
    timeline: 'Weeks 2–5',
    description:
      'Our interior designers draft architectural layouts, curate tactile stone and wood palettes, and present photorealistic 3D views.',
  },
  {
    step: '03',
    title: 'Fixed-Price Proposal',
    timeline: 'Week 6',
    description:
      'You receive a transparent line-by-line contract, locked construction schedule, and complete permit engineering.',
  },
  {
    step: '04',
    title: 'Precision Construction',
    timeline: 'Build Phase',
    description:
      'Your dedicated project manager oversees licensed craftsmen, dust containment, weekly client walk-throughs, and inspections.',
  },
  {
    step: '05',
    title: 'Final Walkthrough & Warranty',
    timeline: 'Completion',
    description:
      'We complete a 60-point white-glove punch list, deliver care guides, and activate your 2-Year Workmanship Warranty.',
  },
];

export const PACKAGES = [
  {
    id: 'design-only',
    name: 'Design Only',
    badge: 'Architectural & Interior Plans',
    startingPrice: 'From $4,500',
    idealFor: 'Homeowners seeking complete architectural drawings, 3D renderings, and finish schedules before hiring a builder.',
    features: [
      'Laser as-built measurements & space planning',
      'Photorealistic 3D interior renderings',
      'Complete cabinetry, tile, stone & lighting specs',
      'Permit-ready architectural drawing package',
    ],
    ctaLabel: 'Request Design Quote',
  },
  {
    id: 'design-build',
    name: 'Design + Build',
    badge: 'Most Popular · Single Contract',
    startingPrice: 'From $35,000',
    idealFor: 'Turnkey kitchen, bath, addition, or whole-home remodeling managed by one accountable team from sketch to final inspection.',
    features: [
      'Everything in Design Only (3D renderings included)',
      'Guaranteed fixed-price construction contract',
      'City permitting, engineering & trade coordination',
      'Dedicated project manager & 2-Year Warranty',
    ],
    ctaLabel: 'Request Design + Build Quote',
    highlighted: true,
  },
  {
    id: 'full-service',
    name: 'Full-Service Estate',
    badge: 'Remodel + Furnishings + Styling',
    startingPrice: 'From $95,000',
    idealFor: 'Whole-home transformations where architecture, remodeling, custom drapery, and heirloom furniture are revealed together.',
    features: [
      'Complete Design + Build structural remodeling',
      'To-the-trade furniture, rug & lighting procurement',
      'Custom window treatments & millwork styling',
      'White-glove installation & editorial reveal day',
    ],
    ctaLabel: 'Request Full-Service Quote',
  },
];

export const INTERIOR_DESIGN_PACKAGES = [
  {
    name: 'E-Design Studio Box',
    price: '$1,850 / room',
    timeline: '2–3 Weeks',
    description:
      'Ideal for out-of-state or DIY-ready homeowners who want a designer-curated floor plan, mood board, and clickable shopping list.',
    deliverables: [
      'Scaled 2D furniture layout & traffic plan',
      'Digital mood board + mailed material sample box',
      'Paint, lighting, rug, and furniture sourcing links',
      'One round of revisions + setup instructions',
    ],
  },
  {
    name: 'Full Room Design',
    price: '$4,500 / room',
    timeline: '5–8 Weeks',
    description:
      'Comprehensive finish and furnishing direction for kitchens, primary suites, or living rooms with white-glove procurement.',
    deliverables: [
      'In-person measurements & 3D perspective views',
      'Custom millwork, drapery & upholstery specifications',
      'Full trade ordering, tracking & damage inspection',
      'In-home furniture placement and styling day',
    ],
  },
  {
    name: 'Whole-Home Design',
    price: 'Custom Proposal ($14,500+)',
    timeline: '10–18 Weeks',
    description:
      'Cohesive architectural finishes, lighting, cabinetry, and furnishings orchestrated across every room of your residence.',
    deliverables: [
      'Architectural finish schedules for your contractor',
      'Dedicated principal & junior designer team',
      'Warehousing & consolidated multi-room installation',
      'Full editorial accessories, art curation & reveal',
    ],
  },
];

export const DESIGN_QUIZ_QUESTIONS: {
  id: string;
  question: string;
  options: { label: string; style: DesignStyleId }[];
}[] = [
  {
    id: 'q1',
    question: 'Which kitchen material pairing feels most like home to you?',
    options: [
      { label: 'Slab walnut, honed basalt, and flush integrated appliances', style: 'Modern' },
      { label: 'Rift-sawn white oak, limewash plaster, and unlacquered brass', style: 'Transitional' },
      { label: 'Inset cream cabinetry, Carrara marble, and polished nickel', style: 'Traditional' },
      { label: 'Warm beadboard, apron-front sink, and soapstone counters', style: 'Farmhouse' },
      { label: 'Pale ash wood, matte white surfaces, and minimalist pulls', style: 'Scandinavian' },
      { label: 'Bleached oak, breezy zellige tile, and woven rattan pendants', style: 'Coastal' },
    ],
  },
  {
    id: 'q2',
    question: 'How do you want your living room to feel when guests walk in?',
    options: [
      { label: 'Crisp, sculptural, and gallery-calm with clean sightlines', style: 'Modern' },
      { label: 'Balanced and timeless—tailored sofas with warm vintage layers', style: 'Transitional' },
      { label: 'Gracious and heritage-rich with crown molding and symmetry', style: 'Traditional' },
      { label: 'Welcoming, cozy, and tactile with exposed timber beams', style: 'Farmhouse' },
      { label: 'Airy, uncluttered, and serenely bright with organic textures', style: 'Scandinavian' },
      { label: 'Sun-washed, relaxed, and effortless like an oceanfront retreat', style: 'Coastal' },
    ],
  },
  {
    id: 'q3',
    question: 'Pick your ideal architectural focal point:',
    options: [
      { label: 'Floor-to-ceiling black steel windows & floating hearth', style: 'Modern' },
      { label: 'An arched plaster doorway framing a sunlit dining room', style: 'Transitional' },
      { label: 'Paneled library wainscoting and carved limestone mantel', style: 'Traditional' },
      { label: 'A vaulted shiplap ceiling with reclaimed oak trusses', style: 'Farmhouse' },
      { label: 'A streamlined white oak built-in wall with hidden storage', style: 'Scandinavian' },
      { label: 'French doors opening to a breezy limestone courtyard', style: 'Coastal' },
    ],
  },
  {
    id: 'q4',
    question: 'Choose a signature color palette:',
    options: [
      { label: 'Charcoal, warm travertine, and matte black accents', style: 'Modern' },
      { label: 'Warm linen, deep olive, terracotta clay, and aged brass', style: 'Transitional' },
      { label: 'Ivory, sage green, heirloom mahogany, and antique gold', style: 'Traditional' },
      { label: 'Cream, warm oat, weathered oak, and oil-rubbed bronze', style: 'Farmhouse' },
      { label: 'Chalk white, pale birch, soft gray, and muted clay', style: 'Scandinavian' },
      { label: 'Sea salt white, driftwood oak, soft sand, and muted slate blue', style: 'Coastal' },
    ],
  },
];

export const STYLE_GUIDE_PROFILES: Record<
  DesignStyleId,
  {
    title: string;
    subtitle: string;
    description: string;
    materials: string[];
    palette: string[];
  }
> = {
  Transitional: {
    title: 'Warm Transitional',
    subtitle: 'Our Signature Editorial Balance',
    description:
      'You gravitate toward timeless architecture softened by organic textures—blending crisp modern proportions with heirloom warmth, plaster arches, natural oak, and patinated brass.',
    materials: ['Rift-Sawn White Oak', 'Honed Taj Mahal Quartzite', 'Limewash Plaster', 'Unlacquered Brass'],
    palette: ['#F7F3EC', '#3B4A2F', '#C2603B', '#D9D4C7'],
  },
  Modern: {
    title: 'Architectural Modern',
    subtitle: 'Clean Lines & Honest Materials',
    description:
      'You love uncluttered spatial flow, dramatic steel-framed glass, flat-panel walnut or oak millwork, and quiet architectural precision where every line has purpose.',
    materials: ['Quarter-Sawn Walnut', 'Honed Basalt', 'Micro-Cement Plaster', 'Matte Bronze'],
    palette: ['#F5F2EB', '#2E2A26', '#7A7268', '#C2603B'],
  },
  Traditional: {
    title: 'Updated Traditional',
    subtitle: 'Tailored Symmetry & Heritage Craft',
    description:
      'You appreciate classic inset cabinetry, thoughtful millwork profiles, marble veining, and rooms grounded by gracious symmetry and enduring craftsmanship.',
    materials: ['Inset Painted Maple', 'Carrara Marble', 'Herringbone Oak', 'Polished Nickel'],
    palette: ['#F7F3EC', '#3B4A2F', '#8E7F6E', '#E9D3C6'],
  },
  Farmhouse: {
    title: 'Modern Heritage Farmhouse',
    subtitle: 'Cozy Timber & Tactile Stone',
    description:
      'You are drawn to welcoming gathering spaces, apron-front fireclay sinks, reclaimed oak beams, soapstone counters, and durable lived-in textures.',
    materials: ['Reclaimed White Oak', 'Honed Soapstone', 'Handmade Brick', 'Oil-Rubbed Bronze'],
    palette: ['#EDE6DA', '#5A4D41', '#3B4A2F', '#C2603B'],
  },
  Scandinavian: {
    title: 'Warm Scandinavian',
    subtitle: 'Light-Filled Serenity & Functional Craft',
    description:
      'You value calm minimalism, bright pale woods, concealed storage, sculptural lighting, and natural wool and linen textiles that keep rooms airy yet cozy.',
    materials: ['Soap-Finished Ash', 'Honed Limestone', 'Bouclé & Wool', 'Brushed Steel'],
    palette: ['#FAF8F4', '#D9D4C7', '#7A7268', '#3B4A2F'],
  },
  Coastal: {
    title: 'Sun-Washed Coastal',
    subtitle: 'Breezy Light & Natural Fibers',
    description:
      'You feel best in effortless, sunlit interiors featuring bleached oak, handmade zellige tile, woven rattan accents, and seamless indoor-outdoor doors.',
    materials: ['Bleached Oak', 'Alabaster Zellige', 'Belgian Linen', 'Woven Cane'],
    palette: ['#F7F3EC', '#D9D4C7', '#6E827A', '#E9D3C6'],
  },
};

export const REVIEWS = [
  {
    id: 'rev-1',
    author: 'Hannah & David Morales',
    location: 'Zilker · Kitchen Remodel',
    rating: 5,
    source: 'Houzz Pro',
    date: 'February 2026',
    projectImage: IMAGES.kitchenEditorial,
    quote:
      'Having architecture, 3D design, and construction under one fixed-price contract eliminated every ounce of remodeling stress. Our kitchen finished on schedule and feels effortless to cook in.',
  },
  {
    id: 'rev-2',
    author: 'Rachel & Thomas Greer',
    location: 'Westlake Hills · Primary Bath',
    rating: 5,
    source: 'Google Reviews',
    date: 'January 2026',
    projectImage: IMAGES.bathroomSpa,
    quote:
      'The daily HEPA dust containment and end-of-day cleanups were remarkable. Their tile craftspeople mitered every zellige corner by hand—the result looks straight out of a design magazine.',
  },
  {
    id: 'rev-3',
    author: 'Lauren & Marcus Chen',
    location: 'Tarrytown · Whole-Home Renovation',
    rating: 5,
    source: 'Angi Super Service',
    date: 'November 2025',
    projectImage: IMAGES.livingArchitectural,
    quote:
      'We interviewed four Austin contractors before choosing Alder & Arch. None came close to their itemized transparency, proactive weekly reports, and architectural eye.',
  },
  {
    id: 'rev-4',
    author: 'Dr. Priya Nair',
    location: 'Barton Creek · Living & Interior Design',
    rating: 5,
    source: 'Google Reviews',
    date: 'October 2025',
    projectImage: IMAGES.moodboardFlatlay,
    quote:
      'Claire and her team understood our taste after one studio visit. Walking into our newly styled living and dining rooms on reveal day was unforgettable.',
  },
  {
    id: 'rev-5',
    author: 'Elena & Sam Kowalski',
    location: 'Travis Heights · Lower Level Suite',
    rating: 5,
    source: 'Yelp Verified',
    date: 'September 2025',
    projectImage: IMAGES.bathroomSpa,
    quote:
      'Every change order was documented upfront before work happened—and there were zero hidden fees at the end. We already booked them for our exterior courtyard next spring.',
  },
  {
    id: 'rev-6',
    author: 'Jordan & Avery Park',
    location: 'Mueller · Addition & Kitchen',
    rating: 5,
    source: 'Houzz Pro',
    date: 'August 2025',
    projectImage: IMAGES.kitchenEditorial,
    quote:
      'From navigating HOA review to installing steel garden doors, their project manager handled everything calmly and professionally.',
  },
];

export const SERVICE_AREAS = [
  {
    city: 'Central Austin',
    neighborhoods: 'Zilker, Barton Hills, Bouldin Creek, South Lamar, Clarksville',
    zips: ['78701', '78703', '78704', '78705'],
    note: 'Home to our South Lamar design showroom and frequent historic bungalow renovations.',
  },
  {
    city: 'Westlake Hills & Rollingwood',
    neighborhoods: 'Westlake, Lost Creek, Davenport Ranch, Barton Creek',
    zips: ['78746', '78735', '78733'],
    note: 'Custom estate kitchens, sculpted limestone baths, and structural whole-home updates.',
  },
  {
    city: 'Tarrytown & Northwest Hills',
    neighborhoods: 'Tarrytown, Bryker Woods, Allandale, Rosedale, Crestview',
    zips: ['78703', '78731', '78756', '78757'],
    note: 'Mid-century architectural preservation, vaulted ceiling additions, and primary suites.',
  },
  {
    city: 'East Austin & Mueller',
    neighborhoods: 'Mueller, Holly, Cherrywood, Travis Heights',
    zips: ['78702', '78722', '78723'],
    note: 'Accessory dwelling units (ADUs), indoor-outdoor kitchen extensions, and E-Design.',
  },
  {
    city: 'Lakeway & Bee Cave',
    neighborhoods: 'Lakeway, Rough Hollow, Spanish Oaks, Lake Travis',
    zips: ['78734', '78738'],
    note: 'Resort-grade primary bathrooms, outdoor kitchens, and full-home furnishing packages.',
  },
  {
    city: 'Dripping Springs & Driftwood',
    neighborhoods: 'Belterra, Headwaters, Caliterra, Hill Country Ranches',
    zips: ['78620', '78619'],
    note: 'Warm Hill Country limestone renovations, mudrooms, and custom pantry additions.',
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: '2026-austin-kitchen-remodel-cost-guide',
    title: 'What Does a Kitchen Remodel Really Cost in 2026? A Transparent Breakdown',
    category: 'Budgeting Guides',
    date: 'March 2026',
    readTime: '6 min read',
    author: 'Claire Bennett, NCIDQ',
    image: IMAGES.kitchenEditorial,
    excerpt:
      'From cabinet construction and quartzite slab fabrication to structural beam permits, learn where remodeling dollars actually go—and how to protect your budget.',
    sections: [
      {
        heading: 'Where Your Kitchen Budget Actually Goes',
        body: 'In a typical full-gut kitchen remodel, cabinetry and installation account for roughly 30–35% of the total investment, followed by skilled trades (plumbing, electrical, drywall, tile) at 25–30%, stone countertops and appliances at 20%, and architectural design, permits, and project management making up the balance.',
      },
      {
        heading: 'Essential vs. Signature vs. Bespoke Tiers',
        body: 'Keeping your existing plumbing footprint and selecting semi-custom inset-look cabinetry keeps projects in the $35,000–$65,000 range. Moving walls, adding a recessed flush steel beam, and specifying custom rift-sawn white oak cabinetry with Taj Mahal quartzite typically ranges from $75,000 to $135,000+.',
      },
      {
        heading: 'Why Fixed-Price Contracts Matter',
        body: 'Allowances and vague "TBD" line items are the #1 reason remodels run 25% over budget. Completing 3D design and material selections before demolition starts lets your design-build partner lock firm pricing upfront.',
      },
    ],
  },
  {
    slug: 'warm-organic-materials-replacing-all-white-kitchens',
    title: 'Warm Organic Materials: Moving Beyond All-White Kitchens & Baths',
    category: 'Design Trends',
    date: 'February 2026',
    readTime: '5 min read',
    author: 'Maya Lin-Vance, Senior Designer',
    image: IMAGES.moodboardFlatlay,
    excerpt:
      'Discover how rift-sawn white oak, mineral limewash plaster, handmade zellige tile, and unlacquered brass bring enduring soul to modern homes.',
    sections: [
      {
        heading: 'Tactile Surfaces That Age Gracefully',
        body: 'Homeowners are trading stark sterile finishes for materials that develop character over time—honed natural stone instead of high-gloss synthetic tops, and living brass hardware that patinates gently with daily touch.',
      },
      {
        heading: 'Balancing Deep Olive & Terracotta With Linen',
        body: 'Using warm linen walls (#F7F3EC) as a bright architectural canvas allows grounded accents like sage-olive island cabinetry or terracotta clay tile to feel calm rather than overwhelming.',
      },
    ],
  },
  {
    slug: 'before-and-after-zilker-1990s-kitchen-transformation',
    title: 'Before & After: Opening Up a Cramped 1990s Kitchen With a Plaster Arch',
    category: 'Before & After Stories',
    date: 'January 2026',
    readTime: '4 min read',
    author: 'Ethan Brooks, Lead Project Manager',
    image: IMAGES.beforeKitchen,
    excerpt:
      'See how removing one non-functional peninsula wall and adding steel-framed garden doors transformed natural light and flow in 10 weeks.',
    sections: [
      {
        heading: 'The Original Bottleneck',
        body: 'The original 1994 kitchen suffered from a narrow L-shaped peninsula, low soffits, honey oak uppers, and a single fluorescent box fixture that left corners dark.',
      },
      {
        heading: 'The Structural Solution',
        body: 'By recessing a laminated veneer lumber beam flush into the attic joists and installing 9-foot steel-framed doors, morning light now reaches all the way into the dining room.',
      },
    ],
  },
  {
    slug: 'spa-bathroom-waterproofing-and-tile-checklist',
    title: '5 Hidden Details That Separate a Luxury Bathroom From a Leaky One',
    category: 'Kitchen & Bath Ideas',
    date: 'December 2025',
    readTime: '5 min read',
    author: 'Ethan Brooks, Lead Project Manager',
    image: IMAGES.bathroomSpa,
    excerpt:
      'Before choosing zellige tile and brass sconces, learn the behind-the-wall waterproofing, slope, and ventilation standards every homeowner should demand.',
    sections: [
      {
        heading: 'Continuous Sealed Membranes & Flood Testing',
        body: 'Beautiful tile is never waterproof on its own. Insist on a continuous sheet membrane system, pre-sloped mortar beds, and a documented 24-hour standing water flood test before tile installation begins.',
      },
      {
        heading: 'Quiet Ventilation & Heated Floors',
        body: 'Pair a whisper-quiet (<1.0 sone) exhaust fan vented strictly through the roof with programmable electric radiant floor heat under limestone or porcelain tile.',
      },
    ],
  },
];

export const FAQ_ITEMS = [
  {
    category: 'Timeline & Process',
    q: 'How long does a typical kitchen or bathroom remodel take?',
    a: 'Design and permitting typically take 4–6 weeks depending on complexity. Construction runs 4–8 weeks for primary bathrooms, 7–12 weeks for full kitchens, and 14–26 weeks for whole-home renovations or structural additions.',
  },
  {
    category: 'Budgets & Pricing',
    q: 'How do your fixed-price contracts work?',
    a: 'During our Design Phase, we finalize every drawing, cabinet elevation, tile, fixture, and structural detail before construction starts. That allows us to present a guaranteed fixed-price contract—so you never face surprise markups unless you request a change.',
  },
  {
    category: 'Permits & Compliance',
    q: 'Do you handle city permits, structural engineering, and HOA approvals?',
    a: 'Yes. As a licensed, insured, and bonded design-build firm, we prepare architectural and MEP plans, coordinate stamped structural engineering, pull all municipal permits, and attend every city inspection.',
  },
  {
    category: 'Change Orders',
    q: 'What happens if we want to change something mid-project?',
    a: 'If you decide to upgrade a fixture or add scope after construction begins, we issue a written Change Order showing exact cost and schedule impact for your digital signature before any extra work is performed.',
  },
  {
    category: 'Living at Home',
    q: 'Can our family live in the house during the remodel?',
    a: 'For single-room kitchens, bathrooms, or additions, yes—most clients stay home comfortably. We erect floor-to-ceiling zippered dust walls, protect hardwoods with Ram Board, run HEPA air scrubbers, and clean daily. For whole-home gut renovations, we advise temporary relocation.',
  },
  {
    category: 'Warranty',
    q: 'What does your 2-Year Workmanship Warranty cover?',
    a: 'We stand behind all carpentry, plumbing, electrical, waterproofing, tile setting, and finish work for two full years after completion, alongside manufacturer warranties on cabinetry, stone, and appliances.',
  },
  {
    category: 'Payment Schedule',
    q: 'What is your typical payment schedule?',
    a: 'Construction payments are tied to verified physical milestones—never front-loaded. Typical milestones include Contract Deposit (10%), Demo & Rough Framing (25%), MEP Rough-In Inspection (25%), Cabinetry & Tile Install (25%), Substantial Completion (10%), and Final Walkthrough Sign-Off (5%).',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Claire Bennett, NCIDQ',
    role: 'Founder & Principal Designer',
    bio: 'With 15 years in residential architecture and interiors, Claire founded Alder & Arch to unite studio-caliber design with accountable construction.',
    image: IMAGES.founderStudio,
  },
  {
    name: 'Ethan Brooks, PMP',
    role: 'Director of Construction',
    bio: 'Former custom home superintendent overseeing structural engineering, city permitting, schedule precision, and clean job-site standards.',
    image: IMAGES.livingArchitectural,
  },
  {
    name: 'Maya Lin-Vance, ASID',
    role: 'Senior Interior Designer',
    bio: 'Leads kitchen millwork detailing, natural stone sourcing, 3D visualization, and full-home furnishing installations.',
    image: IMAGES.moodboardFlatlay,
  },
  {
    name: 'Carlos Mendoza',
    role: 'Master Lead Carpenter',
    bio: '22 years of fine finish carpentry, inset cabinetry installation, custom oak beams, and arched plaster framing.',
    image: IMAGES.kitchenEditorial,
  },
];

export const OPEN_POSITIONS = [
  {
    id: 'job-designer',
    title: 'Intermediate Interior Designer',
    department: 'Design Studio',
    type: 'Full-Time · Austin, TX',
    summary:
      'Lead 3D modeling (Chief Architect / Revit), finish schedules, client material presentations, and construction administration.',
  },
  {
    id: 'job-pm',
    title: 'Residential Project Manager',
    department: 'Construction Operations',
    type: 'Full-Time · Austin, TX',
    summary:
      'Manage 3–5 concurrent kitchen, bath, and whole-home remodels, trade scheduling, weekly client walkthroughs, and quality control.',
  },
  {
    id: 'job-carpenter',
    title: 'Lead Finish Carpenter',
    department: 'Craftsmanship Team',
    type: 'Full-Time · Austin, TX',
    summary:
      'Execute custom cabinetry installs, architectural trim, beam wrapping, interior doors, and precision framing repairs.',
  },
  {
    id: 'job-estimator',
    title: 'Pre-Construction Estimator',
    department: 'Estimating & Procurement',
    type: 'Full-Time · Hybrid / Austin',
    summary:
      'Develop accurate quantity takeoffs, trade bid leveling, and transparent fixed-price client proposals.',
  },
];
