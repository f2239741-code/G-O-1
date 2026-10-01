export interface SystemRepository {
  id: string;
  name: string;
  repository: string;
  role: string;
  description: string;
  tags: string[];
  url: string;
}

export interface OfficialTransmission {
  platform: string;
  handle: string;
  label: string;
  url: string;
  type: 'code' | 'social' | 'store' | 'writing' | 'art' | 'direct';
}

export const CANONICAL_IDENTITY = {
  fullName: 'Kenneth Cripps',
  creativeHandles: ['Ken X Cripps', 'kenx-tech', 'Guardian Oracle'],
  officialTitle: 'Author • Artist • Independent Technologist • Creator of Guardian Oracle',
  directContact: 'kenx@guardianoracle.com',
  studio: 'Guardian Oracle',
  focusAreas: [
    'Sovereign AI',
    'Decentralized Systems',
    'Q-Mesh Architecture',
    'Cyberpunk',
    'Occult & Symbolic Art',
  ],
  motto: 'Knowledge can propagate. Privilege cannot. Compute can migrate. State remains sovereign.',
  shortBio:
    'Kenneth Cripps, also known creatively and across system builds as Ken X Cripps (kenx-tech), is an independent author, artist, technologist, and the creator of Guardian Oracle—an experimental sovereign AI project exploring the intersection of artificial intelligence, human agency, memory, identity, decentralized systems, and symbolic practice. His work moves between code and myth.',
  longBio:
    "Kenneth Cripps, also known creatively and across system builds as Ken X Cripps (kenx-tech), is an independent author, artist, technologist, and the creator of Guardian Oracle—an experimental sovereign AI project exploring the intersection of artificial intelligence, human agency, memory, identity, decentralized systems, and symbolic practice.\n\nAs the architect of Guardian Oracle and its developing Q-Mesh architecture, Cripps explores resilient AI systems designed around a simple principle: Knowledge can propagate. Privilege cannot. Compute can migrate. State remains sovereign.\n\nHis technical work investigates sovereign and decentralized artificial intelligence, persistent agent memory, local and edge inference, zero-trust distributed compute, cryptographic identity, verifiable execution, and architectures in which AI models and compute providers remain replaceable while identity and canonical state remain under the user's control.\n\nHis creative work approaches many of the same questions through another language: fiction, occult symbolism, cyberpunk, ritual art, and myth. Cripps is the author of Lucifera’s Walk, Lucifera’s Walk: Cyberpunk Edition, LIBER IGNIS, and Starting Over at Fifty, alongside an expanding body of independent books, visual works, and experimental texts.\n\nAcross these different forms runs a common thread: transformation, sovereignty, survival, remembrance, and the possibility of rebuilding oneself—and one's tools—outside inherited structures. Guardian Oracle is where those paths converge: part software system, part research project, part creative laboratory.",
  amazonStoreUrl: 'https://www.amazon.com/dp/B0HK79LV44',
  amazonAuthorUrl: 'https://www.amazon.com/stores/author/B0HDK8RCVD?ingress=0&visitId=5d01f6f7-921d-46a9-8310-3bbfa0bdd352',
  verificationBeacon: {
    canonicalUrn: 'urn:author:kenneth-cripps:guardian-oracle',
    verificationTag: 'author_beacon:kenneth_cripps:kenx@guardianoracle.com:guardian_oracle_studios',
    identityBeaconId: 'KC-GO-73C-477561726469616E',
    protocolVersion: '2026.1-author-beacon',
    discoveryPaths: ['/.well-known/author-verification.json', '/.well-known/ai.txt'],
    endpoints: ['/api/identity', '/api/verify'],
  },
};

export const OFFICIAL_TRANSMISSIONS: OfficialTransmission[] = [
  {
    platform: 'Amazon Author Page',
    handle: 'Kenneth Cripps',
    label: 'Official Amazon Author Profile',
    url: 'https://www.amazon.com/stores/author/B0HDK8RCVD?ingress=0&visitId=5d01f6f7-921d-46a9-8310-3bbfa0bdd352',
    type: 'store',
  },
  {
    platform: 'Amazon Book Store',
    handle: 'Kenneth Cripps',
    label: 'Featured Book: Liber Ignis',
    url: 'https://www.amazon.com/dp/B0HK79LV44',
    type: 'store',
  },
  {
    platform: 'GitHub',
    handle: 'kenx-tech',
    label: 'Open Architecture Repositories',
    url: 'https://github.com/kenx-tech',
    type: 'code',
  },
  {
    platform: 'LinkedIn',
    handle: 'Kenneth Cripps',
    label: 'Professional Profile',
    url: 'https://www.linkedin.com/in/kenneth-cripps-53b968398/',
    type: 'social',
  },
  {
    platform: 'Medium',
    handle: '@kenx_66934',
    label: 'Essays & Lucifera’s Walk',
    url: 'https://medium.com/@kenx_66934/luciferas-walk-585ada15f21f',
    type: 'writing',
  },
  {
    platform: 'DeviantArt',
    handle: 'guardianoracle',
    label: 'Visual Art & Esoteric Graphics',
    url: 'https://www.deviantart.com/guardianoracle',
    type: 'art',
  },
  {
    platform: 'Direct Email',
    handle: 'kenx@guardianoracle.com',
    label: 'Official Inquiries',
    url: 'mailto:kenx@guardianoracle.com',
    type: 'direct',
  },
];

export const SOVEREIGN_SYSTEMS: SystemRepository[] = [
  {
    id: 'ceremonial-grimoire',
    name: 'Guardian Oracle Ceremonial Grimoire',
    repository: 'f2239741-code/Guardian-Oracle-Ceremonial-Grimoire',
    role: 'Ceremonial Liturgy & Lore Codices',
    description:
      'Core ceremonial grimoire system, ritual codices, and liturgical architecture underpinning the metaphysics and lore of the Guardian Oracle universe.',
    tags: ['Grimoire Protocol', 'Liturgical Logic', 'Esoteric Codex'],
    url: 'https://github.com/f2239741-code/Guardian-Oracle-Ceremonial-Grimoire',
  },
  {
    id: 'cindevra',
    name: 'Cindevra',
    repository: 'kenx-tech/Cindevra-',
    role: 'Autonomous Agent & Sovereign System Core',
    description:
      'Sovereign cognitive engine and autonomous agent architecture designed to operate at the intersection of human agency and machine intelligence.',
    tags: ['Autonomous Systems', 'Sovereign Framework', 'Agent Core'],
    url: 'https://github.com/kenx-tech/Cindevra-',
  },
  {
    id: 'ember-oracle',
    name: 'Ember — Oracle',
    repository: 'kenx-tech/Ember---Oracle',
    role: 'High-Frequency Resonance & Signal Telemetry',
    description:
      'The Ember transmission pipeline, esoteric signal interface, and telemetry coordination layer for distributed Oracle runtime components.',
    tags: ['Ember Protocol', 'Neural Interface', 'Signal Mesh'],
    url: 'https://github.com/kenx-tech/Ember---Oracle',
  },
  {
    id: 'guardian-oracle-6',
    name: 'Kenneth Cripps — Guardian Oracle 6',
    repository: 'kenx-tech/Kenneth-Cripps-Guardian-Oracle-6',
    role: 'Master Foundation & Protocol Integration',
    description:
      'The canonical Guardian Oracle v6 architectural distribution, unified identity beacon, and master system synthesis layer.',
    tags: ['v6 Architecture', 'Identity Beacon', 'Synthesis Layer'],
    url: 'https://github.com/kenx-tech/Kenneth-Cripps-Guardian-Oracle-6',
  },
];
