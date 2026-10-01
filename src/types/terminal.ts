export interface TerminalLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'ritual' | 'cyber';
  message: string;
  context?: Record<string, unknown>;
}

export type ThemeVariantId =
  | 'solar_ember'
  | 'astral_amethyst'
  | 'cyber_matrix'
  | 'crimson_sanctum'
  | 'frost_ether';

export type SacredGeometryId =
  | 'flower_of_life'
  | 'metatron'
  | 'sri_yantra'
  | 'merkaba'
  | 'torus'
  | 'seed_of_life'
  | 'unicursal_hexagram'
  | 'golden_spiral'
  | 'tesseract'
  | 'vector_equilibrium';

export interface FrequencyDefinition {
  hz: number;
  name: string;
  category: 'Occult & Will' | 'Brainwave & Earth' | 'Solfeggio Core' | 'High Celestial';
  chakraOrRealm: string;
  description: string;
  color: string;
  isSpecial?: boolean;
}

export interface SacredGeometryDefinition {
  id: SacredGeometryId;
  name: string;
  subtitle: string;
  element: string;
  symbol: string;
  description: string;
  philosophicalPrinciple: string;
  ratioOrFormula: string;
}

export interface ThemeVariantConfig {
  id: ThemeVariantId;
  name: string;
  tagline: string;
  accentColor: string;
  accentSecondary: string;
  accentBorder: string;
  accentBg: string;
  canvasBg: string;
  cardBg: string;
  elementTheme: 'fire' | 'ether' | 'water' | 'earth' | 'air';
  glowEffect: string;
  sigilColor: string;
  swatchGradient: string;
}

export interface SystemStatus {
  online: boolean;
  activeFrequency: number;
  activeGeometry: SacredGeometryId;
  memoryUsagePercent: number;
  activeSubscribers: number;
  gasPriceGwei: number;
  blockHeight: number;
  latencyMs: number;
  astralAlignment: string;
  planetaryHour: string;
}

export interface CommandDefinition {
  command: string;
  alias?: string[];
  description: string;
  usage: string;
  category: 'divination' | 'system' | 'web3' | 'audio' | 'sanctum';
}

