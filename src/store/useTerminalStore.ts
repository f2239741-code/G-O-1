import { useSyncExternalStore } from 'react';
import { TerminalLog, SystemStatus, ThemeVariantId, ThemeVariantConfig, SacredGeometryId } from '../types/terminal';
import { ritualAudio } from '../lib/audioSynthesizer';
import { SACRED_FREQUENCIES, SACRED_GEOMETRIES } from '../lib/sacredHarmonics';

export type RealmView = 'sanctuary' | 'walkthrough' | 'oracle' | 'ember-chat' | 'lucifera-sanctum' | 'sigil-forge' | 'flamework' | 'journal' | 'web3-vault' | 'admin';

export const THEME_VARIANTS: Record<ThemeVariantId, ThemeVariantConfig> = {
  solar_ember: {
    id: 'solar_ember',
    name: 'Solar Obsidian',
    tagline: 'Amber & Cinnabar Quantum Flames',
    accentColor: '#f97316',
    accentSecondary: '#fb923c',
    accentBorder: 'rgba(249, 115, 22, 0.3)',
    accentBg: 'rgba(249, 115, 22, 0.1)',
    canvasBg: '#050505',
    cardBg: '#0a0a0a',
    elementTheme: 'fire',
    glowEffect: '0 0 25px rgba(249, 115, 22, 0.25)',
    sigilColor: '#f97316',
    swatchGradient: 'from-orange-500 via-amber-600 to-red-700',
  },
  astral_amethyst: {
    id: 'astral_amethyst',
    name: 'Astral Nebular',
    tagline: 'Supernal Amethyst & Violet Ether',
    accentColor: '#c084fc',
    accentSecondary: '#e879f9',
    accentBorder: 'rgba(192, 132, 252, 0.3)',
    accentBg: 'rgba(168, 85, 247, 0.1)',
    canvasBg: '#07040d',
    cardBg: '#0e0918',
    elementTheme: 'ether',
    glowEffect: '0 0 25px rgba(192, 132, 252, 0.3)',
    sigilColor: '#c084fc',
    swatchGradient: 'from-purple-500 via-fuchsia-600 to-indigo-700',
  },
  cyber_matrix: {
    id: 'cyber_matrix',
    name: 'Alchemical Matrix',
    tagline: 'Phosphor Jade & Cyber Circuitry',
    accentColor: '#10b981',
    accentSecondary: '#34d399',
    accentBorder: 'rgba(16, 185, 129, 0.3)',
    accentBg: 'rgba(16, 185, 129, 0.1)',
    canvasBg: '#020704',
    cardBg: '#041007',
    elementTheme: 'earth',
    glowEffect: '0 0 25px rgba(16, 185, 129, 0.3)',
    sigilColor: '#10b981',
    swatchGradient: 'from-emerald-500 via-teal-600 to-green-800',
  },
  crimson_sanctum: {
    id: 'crimson_sanctum',
    name: 'Blood Moon Sanctum',
    tagline: 'Scarlet Altar & Platinum Runes',
    accentColor: '#ef4444',
    accentSecondary: '#f87171',
    accentBorder: 'rgba(239, 68, 68, 0.3)',
    accentBg: 'rgba(239, 68, 68, 0.1)',
    canvasBg: '#070202',
    cardBg: '#120505',
    elementTheme: 'fire',
    glowEffect: '0 0 25px rgba(239, 68, 68, 0.3)',
    sigilColor: '#ef4444',
    swatchGradient: 'from-red-600 via-rose-700 to-neutral-900',
  },
  frost_ether: {
    id: 'frost_ether',
    name: 'Celestial Frost',
    tagline: 'Supernal Cyan & Silver Glacial Veil',
    accentColor: '#06b6d4',
    accentSecondary: '#38bdf8',
    accentBorder: 'rgba(6, 182, 212, 0.3)',
    accentBg: 'rgba(6, 182, 212, 0.1)',
    canvasBg: '#02060a',
    cardBg: '#050e17',
    elementTheme: 'water',
    glowEffect: '0 0 25px rgba(6, 182, 212, 0.3)',
    sigilColor: '#06b6d4',
    swatchGradient: 'from-cyan-400 via-sky-600 to-blue-900',
  },
};

export interface TerminalStoreState {
  activeView: RealmView;
  activeTheme: ThemeVariantId;
  activeThemeConfig: ThemeVariantConfig;
  isCommandPaletteOpen: boolean;
  isThemeModalOpen: boolean;
  isFundModalOpen: boolean;
  isAudioHumming: boolean;
  activeFrequency: number;
  activeGeometry: SacredGeometryId;
  logs: TerminalLog[];
  systemStatus: SystemStatus;
  setActiveView: (view: RealmView) => void;
  setTheme: (theme: ThemeVariantId) => void;
  toggleCommandPalette: () => void;
  setCommandPaletteOpen: (open: boolean) => void;
  toggleThemeModal: () => void;
  setThemeModalOpen: (open: boolean) => void;
  toggleFundModal: () => void;
  setFundModalOpen: (open: boolean) => void;
  toggleAudioHum: () => boolean;
  setFrequency: (freq: number) => void;
  setGeometry: (geo: SacredGeometryId) => void;
  addLog: (level: TerminalLog['level'], message: string, context?: Record<string, unknown>) => void;
  clearLogs: () => void;
}

let globalView: RealmView = 'sanctuary';
let globalTheme: ThemeVariantId = 'solar_ember';
let globalPaletteOpen = false;
let globalThemeModalOpen = false;
let globalFundModalOpen = false;
let globalIsHumming = false;
let globalFrequency = 93; // Default to the sacred 93Hz Thelemic Sovereign Will
let globalGeometry: SacredGeometryId = 'flower_of_life';
let globalLogs: TerminalLog[] = [
  {
    id: 'log_0',
    timestamp: new Date().toLocaleTimeString(),
    level: 'cyber',
    message: '⚡ Lucifera_OS v3.7 kernel initialized. Quantum cryptographic ledger bound.',
  },
  {
    id: 'log_1',
    timestamp: new Date().toLocaleTimeString(),
    level: 'ritual',
    message: '✦ 93Hz Thelemic Sovereign Will & Divine Agape harmonic calibrated. Sacred Geometry initialized.',
  },
];

let globalStatus: SystemStatus = {
  online: true,
  activeFrequency: 93,
  activeGeometry: 'flower_of_life',
  memoryUsagePercent: 32,
  activeSubscribers: 1428,
  gasPriceGwei: 22.4,
  blockHeight: 62948210,
  latencyMs: 14,
  astralAlignment: 'Sun ☉ / Moon ☽ Trine Alignment',
  planetaryHour: 'Sacred 93Hz Sovereign Will & Love',
};

let terminalVersion = 0;
let terminalListeners: Array<() => void> = [];

function notifyTerminal() {
  terminalVersion++;
  terminalListeners.forEach(l => l());
}

function subscribeTerminal(callback: () => void) {
  terminalListeners.push(callback);
  return () => {
    terminalListeners = terminalListeners.filter(l => l !== callback);
  };
}

function getTerminalSnapshot() {
  return terminalVersion;
}

// Global keyboard shortcut listeners (registered once at module initialization)
if (typeof window !== 'undefined') {
  window.addEventListener('keydown', (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      globalPaletteOpen = !globalPaletteOpen;
      notifyTerminal();
    }
    if (e.key === 'Escape' && globalPaletteOpen) {
      globalPaletteOpen = false;
      notifyTerminal();
    }
    if (e.key === 'Escape' && globalThemeModalOpen) {
      globalThemeModalOpen = false;
      notifyTerminal();
    }
  });
}

export function useTerminalStore(): TerminalStoreState {
  useSyncExternalStore(subscribeTerminal, getTerminalSnapshot);

  const setActiveView = (view: RealmView) => {
    globalView = view;
    addLog('cyber', `✦ Realm transition executed: ${view.toUpperCase()}`);
    notifyTerminal();
  };

  const setTheme = (theme: ThemeVariantId) => {
    globalTheme = theme;
    const cfg = THEME_VARIANTS[theme];
    addLog('ritual', `✦ Aesthetic Matrix realigned to: ${cfg.name} [${cfg.tagline}]`);
    notifyTerminal();
  };

  const toggleCommandPalette = () => {
    globalPaletteOpen = !globalPaletteOpen;
    notifyTerminal();
  };

  const setCommandPaletteOpen = (open: boolean) => {
    globalPaletteOpen = open;
    notifyTerminal();
  };

  const toggleThemeModal = () => {
    globalThemeModalOpen = !globalThemeModalOpen;
    notifyTerminal();
  };

  const setThemeModalOpen = (open: boolean) => {
    globalThemeModalOpen = open;
    notifyTerminal();
  };

  const toggleFundModal = () => {
    globalFundModalOpen = !globalFundModalOpen;
    notifyTerminal();
  };

  const setFundModalOpen = (open: boolean) => {
    globalFundModalOpen = open;
    notifyTerminal();
  };

  const toggleAudioHum = (): boolean => {
    const state = ritualAudio.toggle();
    globalIsHumming = state;
    addLog('ritual', state ? `⚡ ${globalFrequency}Hz Sacred Harmonic Drone activated` : `✧ Sacred Drone dissolved`);
    notifyTerminal();
    return state;
  };

  const setFrequency = (freq: number) => {
    globalFrequency = freq;
    ritualAudio.setFrequency(freq);
    globalStatus.activeFrequency = freq;
    const found = SACRED_FREQUENCIES.find(f => f.hz === freq);
    const label = found ? `${found.hz}Hz [${found.name}]` : `${freq}Hz`;
    addLog('ritual', `⌘ Harmonic calibrated to ${label}`);
    notifyTerminal();
  };

  const setGeometry = (geo: SacredGeometryId) => {
    globalGeometry = geo;
    globalStatus.activeGeometry = geo;
    const found = SACRED_GEOMETRIES[geo];
    const label = found ? `${found.name} (${found.subtitle})` : geo;
    addLog('ritual', `✦ Sacred Geometry matrix shifted to: ${label}`);
    notifyTerminal();
  };

  const addLog = (level: TerminalLog['level'], message: string, context?: Record<string, unknown>) => {
    const newLog: TerminalLog = {
      id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toLocaleTimeString(),
      level,
      message,
      context,
    };
    globalLogs = [newLog, ...globalLogs].slice(0, 80); // Keep last 80 logs
    notifyTerminal();
  };

  const clearLogs = () => {
    globalLogs = [];
    notifyTerminal();
  };

  return {
    activeView: globalView,
    activeTheme: globalTheme,
    activeThemeConfig: THEME_VARIANTS[globalTheme] || THEME_VARIANTS.solar_ember,
    isCommandPaletteOpen: globalPaletteOpen,
    isThemeModalOpen: globalThemeModalOpen,
    isFundModalOpen: globalFundModalOpen,
    isAudioHumming: globalIsHumming,
    activeFrequency: globalFrequency,
    activeGeometry: globalGeometry,
    logs: globalLogs,
    systemStatus: globalStatus,
    setActiveView,
    setTheme,
    toggleCommandPalette,
    setCommandPaletteOpen,
    toggleThemeModal,
    setThemeModalOpen,
    toggleFundModal,
    setFundModalOpen,
    toggleAudioHum,
    setFrequency,
    setGeometry,
    addLog,
    clearLogs,
  };
}
