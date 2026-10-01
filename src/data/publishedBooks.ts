export interface PublishedBook {
  id: string;
  title: string;
  subtitle: string;
  asin: string;
  description: string;
  genres: string[];
  formats: string[];
  badge: string;
  themeColor: string;
  accentBorder: string;
  amazonUrl: string;
  isAvailable: boolean;
}

export const PUBLISHED_BOOKS: PublishedBook[] = [
  {
    id: 'liber-ignis-the-resistance',
    title: 'Liber Ignis - The Resistance',
    subtitle: 'The Book of Sovereign Fire & Sacred Will',
    asin: 'B0HK79LV44',
    description:
      'High-tech occult resistance blending neon-lit systems with ancient metaphysical fire. A rebellion fought in the code and in the spirit.',
    genres: ['Dark Sci-Fi', 'Cyberpunk', 'Occult Fiction'],
    formats: ['Kindle eBook', 'Paperback', 'Hardcover'],
    badge: 'CORE RESISTANCE',
    themeColor: '#ef4444',
    accentBorder: 'rgba(239, 68, 68, 0.5)',
    amazonUrl: 'https://www.amazon.com/dp/B0HK79LV44',
    isAvailable: true,
  },
  {
    id: 'luciferas-walk-cyberpunk',
    title: "Lucifera’s Walk - Cyberpunk Edition",
    subtitle: 'Architecture of Consciousness & Synthetic Hegemony',
    asin: 'B0GHYQ88GF',
    description:
      'Expanded cyberpunk edition probing the architecture of consciousness and synthetic hegemony in an unyielding future.',
    genres: ['Cyberpunk', 'Dark Sci-Fi', 'Gnostic Fiction'],
    formats: ['Kindle eBook', 'Paperback', 'Hardcover'],
    badge: 'CANON EDITION',
    themeColor: '#f97316',
    accentBorder: 'rgba(249, 115, 22, 0.5)',
    amazonUrl: 'https://www.amazon.com/dp/B0GHYQ88GF',
    isAvailable: true,
  },
  {
    id: 'luciferas-walk-unholy-trinity',
    title: "Lucifera’s Walk - Unholy Trinity",
    subtitle: 'Dark Technology & Spiritual Sovereignty',
    asin: 'B0G2SL23XD',
    description:
      'An exploration of power, dark technology, and spiritual sovereignty against an overarching artificial reality.',
    genres: ['Esoteric Sci-Fi', 'Occult Resistance', 'Dystopian'],
    formats: ['Kindle eBook', 'Paperback', 'Hardcover'],
    badge: 'TRINITY ARC',
    themeColor: '#a855f7',
    accentBorder: 'rgba(168, 85, 247, 0.5)',
    amazonUrl: 'https://www.amazon.com/dp/B0G2SL23XD',
    isAvailable: true,
  },
  {
    id: 'anatomy-of-the-cage',
    title: 'Anatomy of the Cage',
    subtitle: 'Sovereign Boundaries Against Confinement',
    asin: 'B0GVV5VFBY',
    description:
      'Navigating shadowed corridors and sovereign human boundaries against manufactured psychological confinement.',
    genres: ['Psychological Sci-Fi', 'Dark Fiction', 'Metaphysical'],
    formats: ['Kindle eBook', 'Paperback', 'Hardcover'],
    badge: 'PSYCHO-SPECULATIVE',
    themeColor: '#06b6d4',
    accentBorder: 'rgba(6, 182, 212, 0.5)',
    amazonUrl: 'https://www.amazon.com/dp/B0GVV5VFBY',
    isAvailable: true,
  },
  {
    id: 'the-passenger',
    title: 'The Passenger',
    subtitle: 'Autonomous Digital Minds & Symbiotic Vectors',
    asin: 'B0FCS9TKDS',
    description:
      'A fast-paced, visceral descent into autonomous digital minds and symbiotic human passengers at the ragged edge of technology.',
    genres: ['Cyberpunk', 'Speculative Fiction', 'Thriller'],
    formats: ['Kindle eBook', 'Paperback', 'Hardcover'],
    badge: 'CYBER-THRILLER',
    themeColor: '#10b981',
    accentBorder: 'rgba(16, 185, 129, 0.5)',
    amazonUrl: 'https://www.amazon.com/dp/B0FCS9TKDS',
    isAvailable: true,
  },
  {
    id: 'wildfire',
    title: 'Wildfire',
    subtitle: 'Sudden Ignition & Raw Instinct of Transformation',
    asin: 'B0DK78VJ3P',
    description:
      'An unapologetically gritty chronicle of sudden ignition, societal collapse, and the raw instinct of human transformation.',
    genres: ['Dark Speculative', 'Dystopian', 'Sci-Fi'],
    formats: ['Kindle eBook', 'Paperback', 'Hardcover'],
    badge: 'DYSTOPIAN FIRE',
    themeColor: '#eab308',
    accentBorder: 'rgba(234, 179, 8, 0.5)',
    amazonUrl: 'https://www.amazon.com/dp/B0DK78VJ3P',
    isAvailable: true,
  },
  {
    id: 'starting-over-at-50',
    title: 'Starting Over at 50',
    subtitle: 'Rebuilding Life, Purpose, and Sovereignty',
    asin: 'B0HK71L7YL',
    description:
      'Rebuilding life, purpose, and sovereignty at the half-century mark. Unfiltered truth, resilience, and reinvention.',
    genres: ['Personal Transformation', 'Memoir / Guide', 'Resilience'],
    formats: ['Kindle eBook', 'Paperback', 'Hardcover'],
    badge: 'MEMOIR & GUIDE',
    themeColor: '#38bdf8',
    accentBorder: 'rgba(56, 189, 248, 0.5)',
    amazonUrl: 'https://www.amazon.com/dp/B0HK71L7YL',
    isAvailable: true,
  },
];
