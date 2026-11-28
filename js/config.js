// ============================================================================
// LOKALS & METRICS (LMC) — CONFIGURABLE SETTINGS & BRAND DATA
// ============================================================================

export const LMC_CONFIG = {
  brandName: 'LOKALS & METRICS',
  shortName: 'LMC',
  descriptor: 'BRANDING | MARKETING | GROWTH',
  logoPath: './assets/lmc-logo.jpg',

  // Configurable Contact & Social Integrations
  contact: {
    whatsappNumber: '918141281898',
    whatsappDisplay: '+91 81412-81898',
    businessEmail: 'lokals.metrics29@gmail.com',
    emailDisplay: 'lokals.metrics29@gmail.com',
    formEndpoint: '',
  },

  social: {
    instagram: 'https://www.instagram.com/internforlife_/',
    linkedin: 'https://www.linkedin.com/in/mayur-wadhwani-824416361',
  },
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

export const PHILOSOPHY_PILLARS = [
  {
    number: '01',
    title: 'PRODUCT FIRST',
    description:
      'We understand the product, its value proposition and what makes it different.',
    accent: '#FFC629',
    shape: 'prism',
  },
  {
    number: '02',
    title: 'STORYTELLING MATTERS',
    description:
      'We create narratives that help consumers connect with products and brands.',
    accent: '#00C6B2',
    shape: 'torus',
  },
  {
    number: '03',
    title: 'CREATIVITY BUILDS RECALL',
    description:
      'We combine compelling visuals, creative direction and consistent brand communication.',
    accent: '#FF5745',
    shape: 'octa',
  },
  {
    number: '04',
    title: 'METRICS DRIVE GROWTH',
    description:
      'We measure reach, engagement, leads, conversions and campaign performance to continuously improve results.',
    accent: '#173B70',
    shape: 'knot',
  },
];

export const SERVICES_LIST = [
  {
    number: '01',
    title: 'SHORT-FORM CONTENT & VIDEO PRODUCTION',
    shortDesc:
      'Scroll-stopping reels, product-led narratives, and high-retention video creatives built for modern feeds.',
    color: '#FF5745',
    shape: 'capsule',
    details: [
      'Instagram Reels.',
      'YouTube Shorts.',
      'Product-focused videos.',
      'UGC-style content.',
      'Promotional videos.',
      'Creative hooks and storytelling.',
      'Video editing and post-production.',
      'Ad creatives.',
    ],
  },
  {
    number: '02',
    title: 'CREATIVE DESIGN & BRAND CONSISTENCY',
    shortDesc:
      'Cohesive visual systems, editorial carousels, and unmistakable brand direction across every touchpoint.',
    color: '#FFC629',
    shape: 'cube',
    details: [
      'Social media creatives.',
      'Instagram carousel design.',
      'Graphic design.',
      'Brand identity development.',
      'Brand colour and typography consistency.',
      'Creative direction.',
      'Social media grid management.',
      'Campaign visualisation.',
    ],
  },
  {
    number: '03',
    title: 'PRODUCT MARKETING & STORYTELLING',
    shortDesc:
      'Turning product truth into sharp positioning, striking product visuals, and launch campaigns that convert.',
    color: '#00C6B2',
    shape: 'icosa',
    details: [
      'Product positioning.',
      'Product photography.',
      'Product visualisation.',
      'Brand storytelling.',
      'Unique selling proposition development.',
      'Product launch campaigns.',
      'Advertising concepts.',
      'Creative product presentations.',
    ],
  },
  {
    number: '04',
    title: 'PERFORMANCE & GROWTH MARKETING',
    shortDesc:
      'Full-funnel paid acquisition engineered for qualified leads, conversion lift, and measurable ROAS.',
    color: '#173B70',
    shape: 'cone',
    details: [
      'Meta advertising.',
      'Instagram and Facebook campaigns.',
      'Google Ads.',
      'Audience targeting.',
      'Retargeting campaigns.',
      'Lead generation.',
      'Conversion optimisation.',
      'ROAS and campaign performance tracking.',
    ],
  },
  {
    number: '05',
    title: 'SOCIAL MEDIA MANAGEMENT & GROWTH',
    shortDesc:
      'Consistent publishing, community momentum, and organic growth systems tailored to your audience.',
    color: '#00C6B2',
    shape: 'torusKnot',
    details: [
      'Instagram management.',
      'Facebook management.',
      'Content calendar planning.',
      'Content publishing.',
      'Community engagement.',
      'Organic growth strategy.',
      'Influencer collaborations.',
      'Audience development.',
    ],
  },
  {
    number: '06',
    title: 'SEARCH VISIBILITY & DIGITAL INTELLIGENCE',
    shortDesc:
      'Modern search dominance across Google and AI answer engines so your brand gets discovered first.',
    color: '#FFC629',
    shape: 'sphereRings',
    details: [
      'Search Engine Optimisation (SEO).',
      'Generative Engine Optimisation (GEO).',
      'AI search visibility.',
      'Website content optimisation.',
      'Online brand presence monitoring.',
      'Search performance analysis.',
    ],
  },
];

export const SUPPORTING_CAPABILITIES = [
  'Influencer marketing',
  'Website and landing page development',
  'E-commerce marketing',
  'Campaign strategy',
  'Brand positioning',
  'Marketing analytics',
];

export const PROCESS_STAGES = [
  {
    number: '01',
    title: 'UNDERSTAND',
    description: 'We study the brand, product, audience and market.',
    color: '#FFC629',
  },
  {
    number: '02',
    title: 'STRATEGISE',
    description:
      'We develop the right positioning, communication and campaign strategy.',
    color: '#00C6B2',
  },
  {
    number: '03',
    title: 'CREATE',
    description:
      'We produce creative content, visual identities and compelling product stories.',
    color: '#FF5745',
  },
  {
    number: '04',
    title: 'DISTRIBUTE',
    description: 'We execute campaigns across relevant digital channels.',
    color: '#173B70',
  },
  {
    number: '05',
    title: 'OPTIMISE',
    description:
      'We analyse performance and refine campaigns to improve measurable outcomes.',
    color: '#00C6B2',
  },
];

export const CAMPAIGN_SHOWCASE = [
  {
    id: 'campaign-01',
    tag: 'SAMPLE / DEMO CAMPAIGN',
    category: 'BEAUTY & SKINCARE',
    title: 'RADIANCE IN EVERY DROP',
    description:
      'Luxury skincare launch concept pairing macro serum texture photography with clean editorial typography and warm studio contrast.',
    image: './assets/campaign-beauty.jpg',
    imageAlt: 'Luxury skincare serum bottle on sculptural travertine stone',
    accent: '#FFC629',
    frames: ['Product Anatomy', 'Visual Hook', 'Conversion Cut'],
  },
  {
    id: 'campaign-02',
    tag: 'SAMPLE / DEMO CAMPAIGN',
    category: 'FASHION & APPAREL',
    title: 'TAILORED FOR MOTION',
    description:
      'Contemporary streetwear editorial campaign built around architectural framing, bold silhouette contrast, and kinetic lookbook pacing.',
    image: './assets/campaign-fashion.jpg',
    imageAlt: 'High-fashion streetwear editorial in royal navy and coral red',
    accent: '#FF5745',
    frames: ['Product Anatomy', 'Visual Hook', 'Conversion Cut'],
  },
  {
    id: 'campaign-03',
    tag: 'SAMPLE / DEMO CAMPAIGN',
    category: 'FOOD & ARTISANAL',
    title: 'CRAFTED FOR CRAVING',
    description:
      'Overhead culinary campaign highlighting artisanal texture, warm natural light, and sensory-first storytelling for local food brands.',
    image: './assets/campaign-food.jpg',
    imageAlt: 'Artisanal pastries and specialty espresso on teal ceramic plate',
    accent: '#00C6B2',
    frames: ['Product Anatomy', 'Visual Hook', 'Conversion Cut'],
  },
  {
    id: 'campaign-04',
    tag: 'SAMPLE / DEMO CAMPAIGN',
    category: 'CONSUMER PRODUCT & LIFESTYLE',
    title: 'DESIGNED FOR DAILY RITUAL',
    description:
      'Modern consumer tech & lifestyle campaign featuring dramatic rim lighting, geometric staging, and crisp product positioning.',
    image: './assets/campaign-lifestyle.jpg',
    imageAlt: 'Minimalist wireless headphones and lifestyle accessories on midnight navy podium',
    accent: '#FFC629',
    frames: ['Product Anatomy', 'Visual Hook', 'Conversion Cut'],
  },
];

export const WHY_LMC_POINTS = [
  'Product-first marketing approach.',
  'Storytelling-led creative direction.',
  'Consistent visual identity.',
  'Audience-focused campaigns.',
  'Data-informed decisions.',
  'Creative execution with commercial intent.',
];

// Genuine client testimonials supplied by LMC (exact names, brands, ratings, and quotes)
export const TESTIMONIALS = [
  {
    id: 'client-01',
    name: 'Ashwita',
    brand: 'Brand Beauty and Feast',
    rating: 4,
    review:
      "We genuinely had no idea what digital marketing could do before getting in touch with LMC. They changed our revenue strategy, and now we're in seven figures.",
  },
  {
    id: 'client-02',
    name: 'Nehal',
    brand: "Ubrano's",
    rating: 4.5,
    review:
      'What a branding strategy they provide! Mind blown, man. I had no chance, but now my brand is competing with Beardo and Urban Gabru, all because of LMC.',
  },
  {
    id: 'client-03',
    name: 'Shrishant',
    brand: 'Mehta and Sons',
    rating: 4.5,
    review: 'Just found out what real branding is called, only because of LMC.',
  },
  {
    id: 'client-04',
    name: 'Shobita',
    brand: 'Bakeologies',
    rating: 4,
    review:
      'They literally made my bakery the most viral one in my locality with the correct audience targeting and visualisation of my product through unique storytelling.',
  },
  {
    id: 'client-05',
    name: 'Ruzwan',
    brand: 'Tacos and Tupacs',
    rating: null, // Rating not provided — must display as not provided
    review:
      'Man, they are literally amazing to work with. I attained six-figure revenue in a year with their marketing campaigns.',
  },
  {
    id: 'client-06',
    name: 'Harish',
    brand: 'Lenses Co.',
    rating: 4,
    review: "LMC, you're doing great in your field. Satisfied!",
  },
  {
    id: 'client-07',
    name: 'Ekta',
    brand: 'Jagruti Fashions',
    rating: 5,
    review:
      'Really loved the way they tell the story of the products. Amazing!',
  },
  {
    id: 'client-08',
    name: 'Devesh',
    brand: 'Mens Hub',
    rating: 5,
    review:
      'I really loved the way they shoot the content. Professionals at an affordable budget. Mind blown, LMC!',
  },
];
