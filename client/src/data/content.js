import {
  LuRuler,
  LuLampFloor,
  LuArmchair,
  LuFeather,
  LuPalette,
  LuLayers
} from 'react-icons/lu';

export const navigationLinks = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' }
];

export const services = [
  {
    icon: LuLayers,
    title: 'Interior Architecture',
    tagline: 'Spatial mastery & material narratives',
    description:
      'Envelope studies, spatial choreography, and structural detailing that harmonize form, light, and proportion.'
  },
  {
    icon: LuArmchair,
    title: 'Tailored Furnishings',
    tagline: 'Bespoke furniture & couture finishes',
    description:
      'Custom ateliers and artisan guilds craft signature pieces, couture textiles, and curated objets for every space.'
  },
  {
    icon: LuLampFloor,
    title: 'Atmospheric Lighting',
    tagline: 'Layered luminance & ambience',
    description:
      'Sculpted lighting compositions elevate architectural nuance, from sunrise panoramas to intimate evening glow.'
  },
  {
    icon: LuPalette,
    title: 'Material Curation',
    tagline: 'Palettes of stone, metal & art',
    description:
      'Rare stones, patinated metals, and gallery-level art curation deliver layered tactility and timeless resonance.'
  },
  {
    icon: LuFeather,
    title: 'Styling & Staging',
    tagline: 'Editorial finesse in every frame',
    description:
      'Editorial styling, botanical artistry, and olfactory programming ensure every vignette is rich yet restrained.'
  },
  {
    icon: LuRuler,
    title: 'Turnkey Delivery',
    tagline: 'White-glove project stewardship',
    description:
      'Holistic project management orchestrates artisans, logistics, and on-site execution with concierge precision.'
  }
];

export const portfolioFilters = ['all', 'residential', 'commercial', 'hospitality'];

export const portfolioProjects = [
  {
    id: 'sea-pearl-residence',
    title: 'Sea Pearl Residence',
    location: 'Juhu Beach, Mumbai',
    description: 'Oceanfront penthouse composed with alabaster stone, bronze inlays, and curated art walkways.',
    category: 'residential',
    cover:
      'https://images.unsplash.com/photo-1615887026845-74e7ad945b1e?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1616628188505-4045f7eb508b?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1600&q=80'
    ],
    beforeAfter: {
      before:
        'https://images.unsplash.com/photo-1521783988130-1d050bb1d7fd?auto=format&fit=crop&w=1400&q=80',
      after:
        'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1400&q=80'
    },
    caseStudyUrl: '#'
  },
  {
    id: 'aurum-lounge',
    title: 'Aurum Lounge',
    location: 'Bandra Kurla Complex, Mumbai',
    description: 'Hospitality lounge celebrating sculptural brass screens, travertine bars, and ambient lighting.',
    category: 'hospitality',
    cover:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1542317854-0d6d3e5d0297?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1529429617124-aee711a54858?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80'
    ],
    caseStudyUrl: '#'
  },
  {
    id: 'atelier-hq',
    title: 'Atelier HQ',
    location: 'Nariman Point, Mumbai',
    description: 'Executive workspace blending smoked oak paneling, quiet pods, and immersive biophilia.',
    category: 'commercial',
    cover:
      'https://images.unsplash.com/photo-1549187774-b4e9b0445b41?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1470309864661-68328b2cd0a5?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1529429617124-aee711a54858?auto=format&fit=crop&w=1600&q=80'
    ],
    caseStudyUrl: '#'
  },
  {
    id: 'lumiere-suites',
    title: 'Lumière Suites',
    location: 'Udaipur, Rajasthan',
    description: 'Boutique suites layered with silk wall panels, carved stone jaalis, and luminous brass accents.',
    category: 'hospitality',
    cover:
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1616594039964-c28d0b061d05?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1600&q=80'
    ],
    beforeAfter: {
      before:
        'https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1400&q=80',
      after:
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80'
    },
    caseStudyUrl: '#'
  },
  {
    id: 'verve-manor',
    title: 'Verve Manor',
    location: 'Hyderabad, Telangana',
    description: 'Three-level residence featuring cascading stair sculptures and a private art salon.',
    category: 'residential',
    cover:
      'https://images.unsplash.com/photo-1616627439348-6a274375ebce?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1529429617124-aee711a54858?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1616628188505-4045f7eb508b?auto=format&fit=crop&w=1600&q=80'
    ],
    caseStudyUrl: '#'
  },
  {
    id: 'havencraft-gallery',
    title: 'HavenCraft Gallery',
    location: 'Kala Ghoda, Mumbai',
    description: 'Curated retail gallery showcasing collectible design and limited-edition collaborations.',
    category: 'commercial',
    cover:
      'https://images.unsplash.com/photo-1529429617124-aee711a54858?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1470309864661-68328b2cd0a5?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1529429617124-aee711a54858?auto=format&fit=crop&w=1600&q=80'
    ],
    caseStudyUrl: '#'
  }
];

export const testimonials = [
  {
    id: 'emilia-hart',
    quote:
      'HavenCraft interpreted our coastal penthouse with exquisite restraint—every detail feels bespoke yet effortless.',
    name: 'Emilia Hart',
    title: 'Sea Pearl Residence',
    avatar: 'https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?auto=format&fit=crop&w=320&q=80'
  },
  {
    id: 'lucas-steiner',
    quote:
      'Their team orchestrated Aurum Lounge with cinematic lighting and hospitality flow—our guests describe it as mesmerizing.',
    name: 'Lucas Steiner',
    title: 'Aurum Hospitality Group',
    avatar: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=320&q=80'
  },
  {
    id: 'serena-valois',
    quote:
      'Our executive headquarters now mirrors our brand legacy—serene, modern, and impeccably functional.',
    name: 'Serena Valois',
    title: 'CEO, Atelier Haven',
    avatar: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=320&q=80'
  }
];

export const aboutHighlights = [
  {
    title: '25-Year Heritage',
    description: 'Rooted in Mumbai, delivering landmark projects across India, the Middle East, and Europe.'
  },
  {
    title: 'Bespoke Atelier',
    description: 'In-house artisan collective crafting couture furniture, art installations, and metalwork.'
  },
  {
    title: 'Sustainable Luxury',
    description: 'Material traceability, responsible sourcing, and regenerative design principles in every commission.'
  }
];
