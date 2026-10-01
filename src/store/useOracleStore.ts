import { useSyncExternalStore } from 'react';
import { TarotCard, SpreadType, OracleChatMessage, SigilConfig, AltarSnapshot } from '../types/oracle';
import { TAROT_DECK, TAROT_SPREADS } from '../lib/tarotData';
import { ritualAudio } from '../lib/audioSynthesizer';

export interface ActiveDrawnCard {
  card: TarotCard;
  positionIndex: number;
  positionLabel: string;
  isReversed: boolean;
  revealed: boolean;
}

export interface OracleStoreState {
  selectedSpread: SpreadType;
  drawnCards: ActiveDrawnCard[];
  activeProphecy: string | null;
  isGeneratingReading: boolean;
  readingError: string | null;
  seekerIntention: string;
  activeSigil: SigilConfig | null;
  savedSigils: SigilConfig[];
  altarSnapshots: AltarSnapshot[];
  chatMessages: OracleChatMessage[];
  isChatLoading: boolean;
  selectSpread: (spread: SpreadType) => void;
  setIntention: (text: string) => void;
  drawSpreadCards: (customIntention?: string) => void;
  revealCard: (index: number) => void;
  revealAllCards: () => void;
  generateProphecy: (seekerName?: string, frequency?: number) => Promise<string | null>;
  resetReading: () => void;
  sendChatMessage: (content: string, seekerName?: string, tier?: string) => Promise<void>;
  createSigil: (intention: string, element: SigilConfig['element'], geometry: SigilConfig['geometryType'], frequency?: number) => SigilConfig;
  updateActiveSigil: (updates: Partial<SigilConfig>) => void;
  saveSigilToGrimoire: (sigil: SigilConfig) => void;
  addAltarSnapshot: (snapshot: Omit<AltarSnapshot, 'id' | 'timestamp'>) => AltarSnapshot;
  deleteAltarSnapshot: (id: string) => void;
}

const STORAGE_KEY_SIGILS = 'lucifera_saved_sigils';
const STORAGE_KEY_ALTARS = 'lucifera_altar_snapshots';

function getStoredSigils(): SigilConfig[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SIGILS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function getStoredAltars(): AltarSnapshot[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ALTARS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

const INITIAL_DEFAULT_SIGIL: SigilConfig = {
  id: 'sig_initial_93',
  intention: 'Supreme Sovereign Will, Divine Clarity & Shield',
  element: 'fire',
  frequency: 93,
  geometryType: 'unicursal_hexagram',
  seedHash: '0x937f3be04d2e8111aa482ac9933b93ce47e693aa',
  createdAt: new Date().toISOString(),
  incantation: 'By the unquenchable Flame of Will and the Sovereign 93 Current, I ignite and seal: "Supreme Sovereign Will, Divine Clarity & Shield". As Will decrees, so it manifests in the astral matrix.',
  chargeLevel: 0,
  consecrated: false,
};

let globalSpread: SpreadType = 'trinity_past_present_future';
let globalDrawnCards: ActiveDrawnCard[] = [];
let globalProphecy: string | null = null;
let globalIsGenerating = false;
let globalReadingError: string | null = null;
let globalIntention = '';
let globalActiveSigil: SigilConfig | null = INITIAL_DEFAULT_SIGIL;
let globalSavedSigils: SigilConfig[] = getStoredSigils();
let globalAltarSnapshots: AltarSnapshot[] = getStoredAltars();
let globalChatMessages: OracleChatMessage[] = [
  {
    id: 'msg_welcome',
    sender: 'oracle',
    content: '✦ *The crystal gates of Lucifera_OS awaken.* Welcome, Seeker. Whisper your inquiry to the flame, or select a sacred Tarot matrix to illuminate the unseen quantum currents of your timeline.',
    timestamp: Date.now() - 30000,
    runeSigil: 'ᚠ ᛏ ✦',
  },
];
let globalChatLoading = false;
let oracleVersion = 0;
let oracleListeners: Array<() => void> = [];

function notifyOracle() {
  oracleVersion++;
  oracleListeners.forEach(l => l());
}

function subscribeOracle(callback: () => void) {
  oracleListeners.push(callback);
  return () => {
    oracleListeners = oracleListeners.filter(l => l !== callback);
  };
}

function getOracleSnapshot() {
  return oracleVersion;
}

export function useOracleStore(): OracleStoreState {
  useSyncExternalStore(subscribeOracle, getOracleSnapshot);

  const selectSpread = (spread: SpreadType) => {
    globalSpread = spread;
    globalDrawnCards = [];
    globalProphecy = null;
    notifyOracle();
  };

  const setIntention = (text: string) => {
    globalIntention = text;
    notifyOracle();
  };

  const drawSpreadCards = (customIntention?: string) => {
    if (customIntention) globalIntention = customIntention;
    const config = TAROT_SPREADS.find(s => s.id === globalSpread) || TAROT_SPREADS[0];
    
    // Shuffle copy of deck
    const shuffled = [...TAROT_DECK].sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, config.cardCount);

    globalDrawnCards = chosen.map((card, idx) => {
      const isReversed = Math.random() < 0.28; // 28% chance of shadow/reversed aspect
      const pos = config.positions[idx] || { label: `Position ${idx + 1}` };
      return {
        card: { ...card, isReversed },
        positionIndex: idx,
        positionLabel: pos.label,
        isReversed,
        revealed: false,
      };
    });

    globalProphecy = null;
    globalReadingError = null;
    ritualAudio.playSigilActivation();
    notifyOracle();
  };

  const revealCard = (index: number) => {
    if (globalDrawnCards[index]) {
      globalDrawnCards[index].revealed = true;
      ritualAudio.playCardRevealChime();
      notifyOracle();
    }
  };

  const revealAllCards = () => {
    globalDrawnCards = globalDrawnCards.map(c => ({ ...c, revealed: true }));
    ritualAudio.playCardRevealChime();
    notifyOracle();
  };

  const generateProphecy = async (seekerName = 'Seeker', frequency = 432): Promise<string | null> => {
    if (globalDrawnCards.length === 0) return null;
    globalIsGenerating = true;
    globalReadingError = null;
    notifyOracle();

    try {
      const cardsPayload = globalDrawnCards.map(c => ({
        name: c.card.name,
        isReversed: c.isReversed,
        position: c.positionLabel,
        element: c.card.element,
        archetype: c.card.cyberpunkArchetype,
      }));

      const res = await fetch('/api/oracle/reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: globalIntention,
          spreadType: globalSpread,
          cards: cardsPayload,
          seekerName,
          frequency,
        }),
      });

      const data = await res.json();
      if (data.success && data.prophecy) {
        globalProphecy = data.prophecy;
        globalIsGenerating = false;
        ritualAudio.playCardRevealChime();
        notifyOracle();
        return data.prophecy;
      } else {
        throw new Error(data.message || 'Prophecy matrix disrupted');
      }
    } catch (err: unknown) {
      globalIsGenerating = false;
      globalReadingError = err instanceof Error ? err.message : 'Error reaching Oracle core';
      notifyOracle();
      return null;
    }
  };

  const resetReading = () => {
    globalDrawnCards = [];
    globalProphecy = null;
    globalReadingError = null;
    globalIntention = '';
    notifyOracle();
  };

  const sendChatMessage = async (content: string, seekerName = 'Seeker', tier = 'Initiate') => {
    if (!content.trim()) return;

    const userMsg: OracleChatMessage = {
      id: `msg_${Date.now()}`,
      sender: 'seeker',
      content: content.trim(),
      timestamp: Date.now(),
    };

    globalChatMessages = [...globalChatMessages, userMsg];
    globalChatLoading = true;
    notifyOracle();

    try {
      const res = await fetch('/api/oracle/ember-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: globalChatMessages,
          seekerName,
          userTier: tier,
        }),
      });

      const data = await res.json();
      if (data.success && data.reply) {
        const oracleMsg: OracleChatMessage = {
          id: `msg_oracle_${Date.now()}`,
          sender: 'oracle',
          content: data.reply,
          timestamp: Date.now(),
          runeSigil: '✦ ᚠ ⍟',
        };
        globalChatMessages = [...globalChatMessages, oracleMsg];
      }
    } catch {
      const fallbackMsg: OracleChatMessage = {
        id: `msg_fallback_${Date.now()}`,
        sender: 'oracle',
        content: '✦ The ether vibrates with your truth, Seeker. The veil is thin; center your intention in your heart-flame and proceed with unwavering clarity.',
        timestamp: Date.now(),
        runeSigil: '⌘ ᛏ',
      };
      globalChatMessages = [...globalChatMessages, fallbackMsg];
    } finally {
      globalChatLoading = false;
      notifyOracle();
    }
  };

  const createSigil = (
    intention: string,
    element: SigilConfig['element'],
    geometry: SigilConfig['geometryType'],
    frequency = 432
  ): SigilConfig => {
    // Generate ancient consecration incantation
    const incantations: Record<string, string> = {
      fire: `By the unquenchable Flame of Will and the Sovereign 93 Current, I ignite and seal: "${intention}". As Will decrees, so it manifests in the astral matrix.`,
      water: `By the abyssal tides of the Astral Sea and the sacred currents of intuition, I bless and flow into: "${intention}". Fluid, sovereign, and eternal.`,
      air: `By the winged breath of Thoth and the crystal geometry of the mind, I broadcast: "${intention}" across all dimensional frequencies.`,
      earth: `By the iron bones of the Earth and the crystalline foundation of the Temple, I root and crystallize: "${intention}". Solid, immutable, and sovereign.`,
      ether: `By the limitless Light of Kether and the Quintessence of the Cosmos, I seal: "${intention}" into the holographic ledger of reality.`,
    };

    const sigil: SigilConfig = {
      id: `sig_${Date.now()}`,
      intention,
      element,
      frequency,
      geometryType: geometry,
      seedHash: `0x${Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`,
      createdAt: new Date().toISOString(),
      incantation: incantations[element] || incantations.fire,
      chargeLevel: 0,
      consecrated: false,
    };
    globalActiveSigil = sigil;
    ritualAudio.playSigilActivation();
    notifyOracle();
    return sigil;
  };

  const updateActiveSigil = (updates: Partial<SigilConfig>) => {
    if (!globalActiveSigil) return;
    globalActiveSigil = { ...globalActiveSigil, ...updates };
    notifyOracle();
  };

  const saveSigilToGrimoire = (sigil: SigilConfig) => {
    const existingIndex = globalSavedSigils.findIndex(s => s.id === sigil.id);
    if (existingIndex >= 0) {
      globalSavedSigils[existingIndex] = sigil;
    } else {
      globalSavedSigils = [sigil, ...globalSavedSigils];
    }
    try {
      localStorage.setItem(STORAGE_KEY_SIGILS, JSON.stringify(globalSavedSigils));
    } catch {
      // ignore storage quota error
    }
    notifyOracle();
  };

  const addAltarSnapshot = (snapshot: Omit<AltarSnapshot, 'id' | 'timestamp'>): AltarSnapshot => {
    const newSnapshot: AltarSnapshot = {
      ...snapshot,
      id: `altar_${Date.now()}`,
      timestamp: Date.now(),
    };
    globalAltarSnapshots = [newSnapshot, ...globalAltarSnapshots];
    try {
      localStorage.setItem(STORAGE_KEY_ALTARS, JSON.stringify(globalAltarSnapshots));
    } catch {
      // storage limit handle
    }
    ritualAudio.playSigilActivation();
    notifyOracle();
    return newSnapshot;
  };

  const deleteAltarSnapshot = (id: string) => {
    globalAltarSnapshots = globalAltarSnapshots.filter(a => a.id !== id);
    try {
      localStorage.setItem(STORAGE_KEY_ALTARS, JSON.stringify(globalAltarSnapshots));
    } catch {
      // ignore
    }
    notifyOracle();
  };

  return {
    selectedSpread: globalSpread,
    drawnCards: globalDrawnCards,
    activeProphecy: globalProphecy,
    isGeneratingReading: globalIsGenerating,
    readingError: globalReadingError,
    seekerIntention: globalIntention,
    activeSigil: globalActiveSigil,
    savedSigils: globalSavedSigils,
    altarSnapshots: globalAltarSnapshots,
    chatMessages: globalChatMessages,
    isChatLoading: globalChatLoading,
    selectSpread,
    setIntention,
    drawSpreadCards,
    revealCard,
    revealAllCards,
    generateProphecy,
    resetReading,
    sendChatMessage,
    createSigil,
    updateActiveSigil,
    saveSigilToGrimoire,
    addAltarSnapshot,
    deleteAltarSnapshot,
  };
}
