export type ArcanaType = 'major' | 'minor';
export type CardSuit = 'wands' | 'cups' | 'swords' | 'pentacles' | 'none';
export type ElementType = 'fire' | 'water' | 'air' | 'earth' | 'ether';

export interface TarotCard {
  id: string;
  number: number;
  name: string;
  latinName: string;
  arcana: ArcanaType;
  suit: CardSuit;
  element: ElementType;
  astrology: string;
  hebrewLetter?: string;
  sigilRune: string;
  keywordsUpright: string[];
  keywordsReversed: string[];
  cyberpunkArchetype: string;
  sacredMeaning: string;
  shadowWarning: string;
  cyberMythos: string;
  glowColor: string;
  isReversed?: boolean;
}

export type SpreadType = 
  | 'single_arcana' 
  | 'trinity_past_present_future' 
  | 'elemental_pentagram' 
  | 'celtic_cross';

export interface SpreadPosition {
  index: number;
  label: string;
  description: string;
  aspect: string;
}

export interface TarotSpreadConfig {
  id: SpreadType;
  name: string;
  cardCount: number;
  description: string;
  ignisCost: number;
  requiredTier: string;
  positions: SpreadPosition[];
}

export interface OracleChatMessage {
  id: string;
  sender: 'seeker' | 'oracle' | 'system';
  content: string;
  timestamp: number;
  runeSigil?: string;
  readingData?: {
    spreadName: string;
    cards: { name: string; isReversed: boolean; position: string }[];
    summary: string;
  };
  streaming?: boolean;
}

import { SacredGeometryId } from './terminal';

export interface AltarSnapshot {
  id: string;
  imageUrl: string;
  title: string;
  ritualPhase: 'Preparation' | 'Invocation' | 'Consecration' | 'Peak Will' | 'Closing';
  timestamp: number;
  associatedSigilId?: string;
  notes?: string;
  detectedElements?: string[];
  resonanceScore?: number;
  astralVibration?: string;
}

export interface SigilConfig {
  id: string;
  intention: string;
  element: ElementType;
  frequency: number;
  geometryType: SacredGeometryId;
  seedHash: string;
  createdAt: string;
  incantation?: string;
  chargeLevel?: number;
  consecrated?: boolean;
  altarPhotoUrl?: string;
}
