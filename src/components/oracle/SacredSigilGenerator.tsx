import React, { useState, useEffect, useRef } from 'react';
import { useOracleStore } from '../../store/useOracleStore';
import { useTerminalStore } from '../../store/useTerminalStore';
import { SigilConfig } from '../../types/oracle';
import { SacredGeometryId } from '../../types/terminal';
import { SACRED_FREQUENCIES, SACRED_GEOMETRIES } from '../../lib/sacredHarmonics';
import { SacredGeometryDisplay } from './SacredGeometryDisplay';
import { AltarOfferingStudio } from './AltarOfferingStudio';
import { ritualAudio } from '../../lib/audioSynthesizer';
import {
  Layers,
  Sparkles,
  Download,
  Flame,
  Radio,
  Zap,
  Check,
  Share2,
  Camera,
  BookOpen,
  Volume2,
  VolumeX,
  Copy,
  Sliders,
  ShieldCheck,
  Compass,
  Maximize2,
  Minimize2,
  Trash2,
  X,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
  Activity,
} from 'lucide-react';
import confetti from 'canvas-confetti';

type ForgeTab = 'sigil_forge' | 'altar_studio' | 'consecration_chamber' | 'grimoire_vault';

export const SacredSigilGenerator: React.FC = () => {
  const {
    activeSigil,
    savedSigils,
    altarSnapshots,
    createSigil,
    updateActiveSigil,
    saveSigilToGrimoire,
  } = useOracleStore();

  const {
    activeFrequency,
    activeGeometry,
    activeThemeConfig,
    setFrequency,
    setGeometry: setGlobalGeometry,
    isAudioHumming,
    toggleAudioHum,
    addLog,
  } = useTerminalStore();

  const [activeTab, setActiveTab] = useState<ForgeTab>('sigil_forge');
  const [intention, setIntention] = useState('Supreme Sovereign Will, Divine Clarity & Shield');
  const [element, setElement] = useState<SigilConfig['element']>('fire');
  const [selectedGeo, setSelectedGeo] = useState<SacredGeometryId>(activeGeometry || 'unicursal_hexagram');
  const [selectedHz, setSelectedHz] = useState<number>(activeFrequency || 93);

  // Consecration Hold-To-Charge State
  const [chargeProgress, setChargeProgress] = useState(0);
  const [isHoldingCharge, setIsHoldingCharge] = useState(false);
  const [isConsecrated, setIsConsecrated] = useState(false);
  const [copiedChant, setCopiedChant] = useState(false);
  const [isChantingAudio, setIsChantingAudio] = useState(false);
  const chargeIntervalRef = useRef<any>(null);

  // Full Screen Ritual Hologram States
  const [isFullscreenHologram, setIsFullscreenHologram] = useState(false);
  const [isCandleZenMode, setIsCandleZenMode] = useState(false);
  const [isBreathGuideActive, setIsBreathGuideActive] = useState(true);
  const [breathPhase, setBreathPhase] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Stillness'>('Inhale');

  // Box Breathing cycle (4s Inhale, 4s Hold, 4s Exhale, 4s Stillness)
  useEffect(() => {
    if (!isFullscreenHologram || !isBreathGuideActive) return;
    const phases: Array<'Inhale' | 'Hold' | 'Exhale' | 'Stillness'> = ['Inhale', 'Hold', 'Exhale', 'Stillness'];
    let currentIdx = 0;
    const interval = setInterval(() => {
      currentIdx = (currentIdx + 1) % phases.length;
      setBreathPhase(phases[currentIdx]);
    }, 4000);
    return () => clearInterval(interval);
  }, [isFullscreenHologram, isBreathGuideActive]);

  // Keyboard navigation inside fullscreen mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isFullscreenHologram) return;
      const geoKeys = Object.keys(SACRED_GEOMETRIES) as SacredGeometryId[];
      const currentIdx = geoKeys.indexOf(selectedGeo);

      if (e.key === 'Escape') {
        setIsFullscreenHologram(false);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        const nextGeo = geoKeys[(currentIdx + 1) % geoKeys.length];
        handleSelectGeometry(nextGeo);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        const prevGeo = geoKeys[(currentIdx - 1 + geoKeys.length) % geoKeys.length];
        handleSelectGeometry(prevGeo);
      } else if (e.key === ' ') {
        e.preventDefault();
        toggleAudioHum();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreenHologram, selectedGeo, isAudioHumming]);

  // Update global audio & geometry when tab or selection changes
  const handleSelectFrequency = (hz: number) => {
    setSelectedHz(hz);
    setFrequency(hz);
    if (activeSigil) {
      updateActiveSigil({ frequency: hz });
    }
    ritualAudio.playFrequencyTuneChime(hz);
    if (!isAudioHumming) toggleAudioHum();
  };

  const handleSelectGeometry = (geo: SacredGeometryId) => {
    setSelectedGeo(geo);
    setGlobalGeometry(geo);
    if (activeSigil) {
      updateActiveSigil({ geometryType: geo });
    }
    ritualAudio.playSigilActivation();
  };

  const handleSelectElement = (el: SigilConfig['element']) => {
    setElement(el);
    if (activeSigil) {
      updateActiveSigil({ element: el });
    }
  };

  const handleIntentionChange = (val: string) => {
    setIntention(val);
    if (activeSigil) {
      updateActiveSigil({ intention: val });
    }
  };

  // Generate / Forge action
  const handleGenerate = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!intention.trim()) return;

    const sigil = createSigil(intention, element, selectedGeo, selectedHz);
    setGlobalGeometry(selectedGeo);
    setFrequency(selectedHz);
    setIsConsecrated(false);
    setChargeProgress(0);
    addLog('ritual', `✦ Forged Sacred Sigil [${selectedGeo}] @ ${selectedHz}Hz for: "${intention}"`);

    try {
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.5 },
        colors: [activeThemeConfig.accentColor, '#c084fc', '#38bdf8', '#fbbf24'],
      });
    } catch {}
  };

  // Hold-to-Charge Consecration Logic
  const startCharging = () => {
    setIsHoldingCharge(true);
    if (chargeIntervalRef.current) clearInterval(chargeIntervalRef.current);

    chargeIntervalRef.current = setInterval(() => {
      setChargeProgress(prev => {
        if (prev >= 100) {
          clearInterval(chargeIntervalRef.current);
          completeConsecration();
          return 100;
        }
        return prev + 2.5; // ~2 seconds to full charge
      });
    }, 50);
  };

  const stopCharging = () => {
    setIsHoldingCharge(false);
    if (chargeIntervalRef.current) {
      clearInterval(chargeIntervalRef.current);
    }
    if (chargeProgress < 100) {
      setChargeProgress(0);
    }
  };

  const completeConsecration = () => {
    setIsConsecrated(true);
    setIsHoldingCharge(false);
    ritualAudio.playConsecrationBurst();
    if (activeSigil) {
      updateActiveSigil({ consecrated: true, chargeLevel: 100 });
      saveSigilToGrimoire({ ...activeSigil, consecrated: true, chargeLevel: 100 });
    }
    addLog('ritual', `⚡ CONSECRATION COMPLETE: Sigil imbued with 100% Astral Coherence @ ${selectedHz}Hz`);

    try {
      confetti({
        particleCount: 90,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#f97316', '#fbbf24', '#c084fc', '#38bdf8', '#ffffff'],
      });
    } catch {}
  };

  // Speak incantation chant via Web Speech API
  const speakIncantation = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    if (isChantingAudio) {
      window.speechSynthesis.cancel();
      setIsChantingAudio(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.85;
    utterance.pitch = 0.8;
    utterance.onend = () => setIsChantingAudio(false);
    utterance.onerror = () => setIsChantingAudio(false);

    setIsChantingAudio(true);
    window.speechSynthesis.speak(utterance);
  };

  // Copy Incantation Chant to Clipboard
  const handleCopyChant = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedChant(true);
    setTimeout(() => setCopiedChant(false), 2000);
  };

  // Download Sigil Graphic (Canvas render)
  const handleDownloadSigil = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1200;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Dark sacred background
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, 1200, 1200);

    // Glowing border ring
    ctx.strokeStyle = activeColor;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(600, 600, 520, 0, Math.PI * 2);
    ctx.stroke();

    // Text details
    ctx.font = 'bold 36px monospace';
    ctx.fillStyle = activeColor;
    ctx.textAlign = 'center';
    ctx.fillText(`✦ LUCIFERA_OS // SACRED SIGIL @ ${selectedHz}Hz ✦`, 600, 120);

    ctx.font = '28px serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`"${activeSigil?.intention || intention}"`, 600, 1080);

    ctx.font = '20px monospace';
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.fillText(`HASH: ${activeSigil?.seedHash || '0x93f...8a24'} | ELEMENT: ${element.toUpperCase()}`, 600, 1130);

    const link = document.createElement('a');
    link.download = `sigil_${selectedGeo}_${selectedHz}hz_${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    ritualAudio.playSigilActivation();
    addLog('ritual', `💾 Exported High-Res Sigil PNG [${selectedGeo}]`);
  };

  const elementColors: Record<string, string> = {
    fire: '#f97316',
    water: '#06b6d4',
    air: '#38bdf8',
    earth: '#10b981',
    ether: '#c084fc',
  };

  const activeColor = elementColors[element] || activeThemeConfig.accentColor;
  const currentGeoDef = SACRED_GEOMETRIES[selectedGeo] || SACRED_GEOMETRIES.unicursal_hexagram;

  return (
    <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-6 text-[#d4d4d8]">
      {/* Top Header Navigation Strip */}
      <div
        className="mb-6 rounded-2xl border bg-[#0a0a0a]/95 backdrop-blur-md p-5 shadow-2xl transition-all"
        style={{
          borderColor: activeThemeConfig.accentBorder,
          boxShadow: `0 0 30px ${activeThemeConfig.accentBg}`,
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider" style={{ color: activeThemeConfig.accentColor }}>
              <Layers className="h-3.5 w-3.5 animate-pulse" />
              <span>CYBER-OCCULT RITUAL FORGE & SANCTUM OS</span>
            </div>
            <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              <span>Sacred Ritual Forge</span>
              <span className="font-mono text-xs sm:text-sm font-semibold px-2.5 py-0.5 rounded border border-orange-500/40 bg-orange-500/10 text-orange-400">
                {selectedHz}Hz Current
              </span>
            </h1>
          </div>

          {/* Mode Tabs Selector */}
          <div className="flex flex-wrap items-center gap-1.5 bg-black/60 border border-white/10 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab('sigil_forge')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                activeTab === 'sigil_forge'
                  ? 'bg-white/15 text-white border border-white/20 shadow'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Layers className="h-3.5 w-3.5" style={activeTab === 'sigil_forge' ? { color: activeThemeConfig.accentColor } : {}} />
              <span>SIGIL FORGE</span>
            </button>

            <button
              onClick={() => setActiveTab('altar_studio')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                activeTab === 'altar_studio'
                  ? 'bg-orange-500/20 text-orange-300 border border-orange-500/50 shadow'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Camera className="h-3.5 w-3.5 text-orange-400" />
              <span>ALTAR & PHOTOS {altarSnapshots.length > 0 && `(${altarSnapshots.length})`}</span>
            </button>

            <button
              onClick={() => setActiveTab('consecration_chamber')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                activeTab === 'consecration_chamber'
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/50 shadow'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Zap className="h-3.5 w-3.5 text-purple-400" />
              <span>CONSECRATION</span>
            </button>

            <button
              onClick={() => setActiveTab('grimoire_vault')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                activeTab === 'grimoire_vault'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
              <span>GRIMOIRE VAULT {savedSigils.length > 0 && `(${savedSigils.length})`}</span>
            </button>
          </div>
        </div>

        <p className="mt-3 text-xs sm:text-sm text-white/60">
          Imbue conscious will into mathematical harmonics, snap or upload altar offerings, superimpose sacred holographic sigils, and consecrate your ceremonies into the cryptographic ledger.
        </p>
      </div>

      {/* TAB 1: SIGIL FORGE & HARMONIC RESONATOR */}
      {activeTab === 'sigil_forge' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Form: Inputs and Controls */}
            <div
              className="lg:col-span-7 rounded-2xl border bg-[#0a0a0a] p-6 shadow-2xl space-y-5"
              style={{ borderColor: activeThemeConfig.accentBorder }}
            >
              <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                <Flame className="h-4 w-4" style={{ color: activeThemeConfig.accentColor }} />
                <span>1. Formulate Will & Affirmation</span>
              </h3>

              {/* Intention Input */}
              <div>
                <label className="block text-[11px] font-mono text-white/40 uppercase mb-1.5">
                  INTENTION / AFFIRMATION WILL:
                </label>
                <input
                  type="text"
                  value={intention}
                  onChange={e => handleIntentionChange(e.target.value)}
                  placeholder="e.g. Supreme Sovereign Will, 93 Agape Authority, Infinite Abundance"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none font-mono placeholder:text-white/30"
                />
              </div>

              {/* Harmonic Frequency Selector (Featuring 93Hz and 44Hz) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-[11px] font-mono text-white/40 uppercase">
                    HARMONIC RESONANCE CALIBRATION:
                  </label>
                  <button
                    type="button"
                    onClick={() => handleSelectFrequency(93)}
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border flex items-center gap-1 cursor-pointer ${
                      selectedHz === 93
                        ? 'border-orange-500 bg-orange-500/30 text-orange-300'
                        : 'border-orange-500/30 bg-orange-500/10 text-orange-400 hover:bg-orange-500/20'
                    }`}
                  >
                    <Zap className="h-3 w-3" />
                    <span>93Hz THELEMIC WILL</span>
                  </button>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
                  {[93, 7.83, 40, 44, 111, 174, 396, 432, 528, 639, 741, 852, 963, 1080].map(hz => (
                    <button
                      type="button"
                      key={hz}
                      onClick={() => handleSelectFrequency(hz)}
                      className={`rounded-lg border py-1.5 px-2 text-center text-xs font-mono transition-all cursor-pointer ${
                        selectedHz === hz
                          ? 'border-white/50 bg-white/20 text-white font-bold shadow'
                          : 'border-white/10 bg-white/5 text-white/60 hover:text-white hover:bg-white/10'
                      }`}
                      style={selectedHz === hz ? { borderColor: activeThemeConfig.accentColor, color: activeThemeConfig.accentColor } : {}}
                    >
                      {hz}Hz
                    </button>
                  ))}
                </div>
              </div>

              {/* Geometry Pattern Selector Grid (All 10 Sacred Geometries) */}
              <div>
                <label className="block text-[11px] font-mono text-white/40 uppercase mb-2">
                  SACRED GEOMETRIC MATRIX PATTERN ({Object.keys(SACRED_GEOMETRIES).length} PATTERNS):
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {(Object.keys(SACRED_GEOMETRIES) as SacredGeometryId[]).map(geoId => {
                    const def = SACRED_GEOMETRIES[geoId];
                    const isSelected = selectedGeo === geoId;
                    return (
                      <button
                        type="button"
                        key={geoId}
                        onClick={() => handleSelectGeometry(geoId)}
                        className={`group relative flex flex-col items-center justify-between rounded-xl border p-2.5 text-center transition-all cursor-pointer overflow-hidden ${
                          isSelected
                            ? 'border-white/40 bg-white/15 shadow-md'
                            : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
                        }`}
                        style={
                          isSelected
                            ? {
                                borderColor: activeThemeConfig.accentColor,
                                backgroundColor: activeThemeConfig.accentBg,
                              }
                            : {}
                        }
                      >
                        <div className="h-10 w-10 flex items-center justify-center my-1">
                          <SacredGeometryDisplay
                            type={geoId}
                            color={isSelected ? activeThemeConfig.accentColor : '#ffffff'}
                            size={38}
                            animate={false}
                            opacity={isSelected ? 1 : 0.4}
                          />
                        </div>
                        <span
                          className="mt-1 font-serif text-[11px] font-bold text-white group-hover:text-white line-clamp-1"
                          style={isSelected ? { color: activeThemeConfig.accentColor } : {}}
                        >
                          {def.name}
                        </span>
                        <span className="text-[9px] font-mono text-white/40 line-clamp-1">
                          {def.symbol} {def.element}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Elemental Alignment */}
              <div>
                <label className="block text-[11px] font-mono text-white/40 uppercase mb-1.5">
                  ELEMENTAL INFUSION:
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {(['fire', 'water', 'air', 'earth', 'ether'] as const).map(el => (
                    <button
                      type="button"
                      key={el}
                      onClick={() => handleSelectElement(el)}
                      className={`rounded-lg border py-2 text-xs font-mono capitalize transition-all cursor-pointer ${
                        element === el
                          ? 'border-white/40 bg-white/15 text-white font-bold'
                          : 'border-white/10 bg-white/5 text-white/60 hover:text-white hover:border-white/20'
                      }`}
                      style={element === el ? { borderColor: elementColors[el], color: elementColors[el] } : {}}
                    >
                      {el}
                    </button>
                  ))}
                </div>
              </div>

              {/* CTA Forge Button */}
              <button
                type="button"
                onClick={() => handleGenerate()}
                className="w-full flex items-center justify-center gap-2 rounded-xl py-3.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-black transition-all cursor-pointer shadow-lg hover:scale-101"
                style={{
                  backgroundColor: activeThemeConfig.accentColor,
                  boxShadow: `0 0 20px ${activeThemeConfig.accentBg}`,
                }}
              >
                <Sparkles className="h-4 w-4 text-black" />
                <span>FORGE & CONSECRATE SIGIL [{currentGeoDef.name} @ {selectedHz}Hz]</span>
              </button>
            </div>

            {/* Right Column: Visual Consecrated Sigil Centerpiece */}
            <div
              className="lg:col-span-5 rounded-2xl border bg-[#0a0a0a] p-6 text-center shadow-2xl relative overflow-hidden flex flex-col justify-between"
              style={{
                borderColor: activeThemeConfig.accentBorder,
                boxShadow: `0 0 35px ${activeThemeConfig.accentBg}`,
              }}
            >
              <div className="flex flex-col items-center justify-center">
                <div className="flex items-center justify-between w-full border-b border-white/10 pb-2 mb-4 text-[10px] font-mono text-white/50">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>SACRED MATRIX HOLOGRAM</span>
                  </div>
                  <button
                    id="fullscreen-matrix-hologram-btn"
                    type="button"
                    onClick={() => setIsFullscreenHologram(true)}
                    className="flex items-center gap-1.5 rounded-lg border border-orange-500/50 bg-orange-500/20 hover:bg-orange-500/35 px-2.5 py-1 text-[10px] font-mono font-bold text-orange-300 transition-all cursor-pointer shadow hover:scale-105"
                    title="Enter Full Screen Ritual Meditation"
                  >
                    <Maximize2 className="h-3 w-3 text-orange-400" />
                    <span>FULL SCREEN RITUAL</span>
                  </button>
                </div>

                <div
                  onClick={() => setIsFullscreenHologram(true)}
                  className="group relative flex h-64 w-64 sm:h-72 sm:w-72 items-center justify-center rounded-full border p-6 transition-all my-2 cursor-pointer"
                  style={{
                    borderColor: activeColor,
                    backgroundColor: '#050505',
                    boxShadow: `0 0 50px ${activeColor}30, inset 0 0 30px rgba(0,0,0,0.9)`,
                  }}
                  title="Click to expand to Full Screen Ritual Mode"
                >
                  <SacredGeometryDisplay
                    type={selectedGeo}
                    color={activeColor}
                    size={200}
                    animate={true}
                    opacity={0.95}
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/75 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="h-6 w-6 text-orange-400 mb-1" />
                    <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">EXPAND FULL SCREEN</span>
                    <span className="text-[10px] font-mono text-orange-400/80 mt-0.5">CEREMONIAL FOCUS MODE</span>
                  </div>
                </div>

                <div className="mt-4 max-w-sm">
                  <div className="flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-widest text-orange-400 font-semibold">
                    <span>{currentGeoDef.name}</span>
                    <span>•</span>
                    <span>{selectedHz}Hz HARMONIC</span>
                  </div>
                  <h2 className="mt-1 font-serif text-lg sm:text-xl font-bold text-white">
                    "{activeSigil?.intention || intention}"
                  </h2>
                  <p className="mt-1.5 text-xs font-mono text-white/50 line-clamp-2">
                    {currentGeoDef.philosophicalPrinciple}
                  </p>
                </div>
              </div>

              {/* Quick Action Matrix */}
              <div className="mt-6 pt-4 border-t border-white/10 space-y-2">
                <button
                  id="fullscreen-matrix-hologram-btn-large"
                  type="button"
                  onClick={() => setIsFullscreenHologram(true)}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-orange-500/60 bg-orange-500/20 hover:bg-orange-500/30 py-2.5 text-xs font-mono font-bold text-orange-300 transition-all cursor-pointer shadow-lg hover:scale-101"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-orange-400" />
                  <span>FULL SCREEN RITUAL VIEW</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleDownloadSigil}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 py-2 text-xs font-mono text-white transition-all cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5 text-emerald-400" />
                    <span>DOWNLOAD PNG</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('altar_studio')}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 py-2 text-xs font-mono text-white/80 hover:text-white transition-all cursor-pointer"
                  >
                    <Camera className="h-3.5 w-3.5 text-orange-400" />
                    <span>PROJECT ON ALTAR</span>
                  </button>
                </div>

                <button
                  onClick={() => {
                    if (activeSigil) saveSigilToGrimoire(activeSigil);
                    addLog('ritual', `🏛️ Consecrated Sigil saved to Sacred Grimoire Vault`);
                    setActiveTab('consecration_chamber');
                  }}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-purple-500/60 bg-purple-500/20 hover:bg-purple-500/30 py-2.5 text-xs font-mono font-bold text-purple-300 transition-all cursor-pointer shadow-md"
                >
                  <Zap className="h-3.5 w-3.5" />
                  <span>ENTER CONSECRATION CHAMBER</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ALTAR PHOTO & SACRED OFFERING STUDIO */}
      {activeTab === 'altar_studio' && (
        <AltarOfferingStudio
          onSelectAltarForSigil={imageUrl => {
            if (activeSigil) {
              updateActiveSigil({ altarPhotoUrl: imageUrl });
            }
          }}
        />
      )}

      {/* TAB 3: CEREMONIAL CONSECRATION CHAMBER */}
      {activeTab === 'consecration_chamber' && (
        <div className="space-y-6">
          <div
            className="rounded-2xl border bg-[#0a0a0a] p-6 sm:p-8 shadow-2xl relative overflow-hidden text-center"
            style={{
              borderColor: isConsecrated ? '#22c55e' : activeThemeConfig.accentBorder,
              boxShadow: `0 0 40px ${isConsecrated ? '#22c55e30' : activeThemeConfig.accentBg}`,
            }}
          >
            <div className="max-w-2xl mx-auto space-y-6">
              <div>
                <div className="flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-wider text-purple-400">
                  <Zap className="h-3.5 w-3.5 animate-pulse" />
                  <span>CEREMONIAL CONSECRATION CHAMBER</span>
                </div>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-white">
                  {isConsecrated ? '✦ Sigil Consecrated & Sealed ✦' : 'Hold to Charge & Consecrate'}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-white/60">
                  Hold down the energetic charge button below. Channel your sovereign focus, speak the ancient invocation, and release when 100% capacity is ignited.
                </p>
              </div>

              {/* Visual Interactive Charge Vortex */}
              <div className="relative mx-auto flex h-60 w-60 items-center justify-center my-4">
                {/* Outer Progress Ring SVG */}
                <svg className="absolute inset-0 h-full w-full -rotate-90">
                  <circle
                    cx="120"
                    cy="120"
                    r="105"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="6"
                    fill="none"
                  />
                  <circle
                    cx="120"
                    cy="120"
                    r="105"
                    stroke={isConsecrated ? '#22c55e' : activeColor}
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={2 * Math.PI * 105}
                    strokeDashoffset={2 * Math.PI * 105 * (1 - chargeProgress / 100)}
                    strokeLinecap="round"
                    className="transition-all duration-75"
                  />
                </svg>

                {/* Inner Geometry & Charge Button */}
                <div
                  onMouseDown={startCharging}
                  onMouseUp={stopCharging}
                  onMouseLeave={stopCharging}
                  onTouchStart={startCharging}
                  onTouchEnd={stopCharging}
                  className={`group relative flex h-44 w-44 items-center justify-center rounded-full border p-4 transition-all cursor-pointer select-none ${
                    isHoldingCharge
                      ? 'scale-105 shadow-2xl border-white ring-4 ring-orange-500/50'
                      : 'hover:scale-102 border-white/20 bg-black/80'
                  }`}
                  style={{
                    backgroundColor: '#050505',
                    boxShadow: `0 0 35px ${isConsecrated ? '#22c55e50' : `${activeColor}40`}`,
                  }}
                >
                  <SacredGeometryDisplay
                    type={selectedGeo}
                    color={isConsecrated ? '#22c55e' : activeColor}
                    size={110}
                    animate={isHoldingCharge || isConsecrated}
                    opacity={isHoldingCharge ? 1 : 0.8}
                  />

                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="font-mono text-xs font-bold text-white">
                      {isConsecrated ? 'RE-CHARGE' : isHoldingCharge ? 'HOLDING...' : 'HOLD TO CHARGE'}
                    </span>
                    <span className="text-[10px] font-mono text-orange-400 mt-0.5">
                      {Math.round(chargeProgress)}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Charge Telemetry Bar */}
              <div className="max-w-md mx-auto space-y-1.5 font-mono text-xs">
                <div className="flex items-center justify-between text-white/60">
                  <span>ASTRAL CHARGE STATUS:</span>
                  <span className="font-bold text-white">
                    {isConsecrated ? '100% CONSECRATED' : `${Math.round(chargeProgress)}% CAPACITY`}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full transition-all duration-75"
                    style={{
                      width: `${chargeProgress}%`,
                      backgroundColor: isConsecrated ? '#22c55e' : activeColor,
                    }}
                  />
                </div>
              </div>

              {/* Incantation Codex Card */}
              <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-left space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <div className="flex items-center gap-2">
                    <Flame className="h-4 w-4 text-orange-400" />
                    <h4 className="font-serif text-sm font-bold text-white">
                      Ceremonial Incantation Codex ({element.toUpperCase()})
                    </h4>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => speakIncantation(activeSigil?.incantation || 'By the Sovereign 93 Current')}
                      className={`flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[10px] font-mono transition-all cursor-pointer ${
                        isChantingAudio
                          ? 'border-purple-500 bg-purple-500/30 text-purple-300 animate-pulse'
                          : 'border-white/15 bg-white/5 text-white/70 hover:text-white'
                      }`}
                    >
                      <Volume2 className="h-3 w-3" />
                      <span>{isChantingAudio ? 'STOP VOICE' : 'RECITE CHANT'}</span>
                    </button>
                    <button
                      onClick={() => handleCopyChant(activeSigil?.incantation || '')}
                      className="flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-mono text-white/70 hover:text-white cursor-pointer"
                    >
                      {copiedChant ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                      <span>{copiedChant ? 'COPIED' : 'COPY'}</span>
                    </button>
                  </div>
                </div>

                <p className="font-serif italic text-white/90 text-sm sm:text-base leading-relaxed">
                  "{activeSigil?.incantation}"
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-between text-[10px] font-mono text-white/40 border-t border-white/5">
                  <span>SEED HASH: {activeSigil?.seedHash}</span>
                  <span>CONSECRATED: {isConsecrated ? 'YES (IMMUTABLE)' : 'PENDING'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: SACRED GRIMOIRE VAULT */}
      {activeTab === 'grimoire_vault' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-emerald-400" />
                  <span>Sacred Grimoire Vault</span>
                </h3>
                <p className="text-xs font-mono text-white/50 mt-0.5">
                  Archived forged sigils, consecrated altar photographs, and immutable ritual ledger records.
                </p>
              </div>
              <span className="text-xs font-mono text-white/40">
                {savedSigils.length} SIGILS • {altarSnapshots.length} ALTAR PHOTOS
              </span>
            </div>

            {/* Saved Sigils Grid */}
            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase text-white/60 mb-3">
                CONSECRATED SIGILS MATRIX:
              </h4>

              {savedSigils.length === 0 ? (
                <div className="text-center py-10 rounded-xl border border-dashed border-white/10 p-6 text-white/40 font-mono text-xs">
                  No sigils saved to the Grimoire yet. Forge and consecrate a sigil in Tab 1!
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {savedSigils.map(sig => {
                    const geoDef = SACRED_GEOMETRIES[sig.geometryType] || SACRED_GEOMETRIES.flower_of_life;
                    return (
                      <div
                        key={sig.id}
                        className="group rounded-xl border border-white/10 bg-white/5 p-4 transition-all hover:border-orange-500/50"
                      >
                        <div className="flex items-center justify-between border-b border-white/10 pb-2">
                          <span className="text-[10px] font-mono uppercase text-orange-400">
                            {sig.frequency}Hz • {sig.element}
                          </span>
                          <span className="text-[9px] font-mono text-white/40">
                            {new Date(sig.createdAt).toLocaleDateString()}
                          </span>
                        </div>

                        <div className="my-4 flex items-center justify-center">
                          <SacredGeometryDisplay
                            type={sig.geometryType}
                            color={elementColors[sig.element] || activeThemeConfig.accentColor}
                            size={70}
                            animate={false}
                          />
                        </div>

                        <h5 className="font-serif text-sm font-bold text-white line-clamp-2">
                          "{sig.intention}"
                        </h5>
                        <p className="text-[10px] font-mono text-white/50 mt-1">
                          {geoDef.name} ({geoDef.symbol})
                        </p>

                        <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
                          <span className="text-[9px] font-mono text-white/30 truncate max-w-[120px]">
                            {sig.seedHash}
                          </span>
                          <button
                            onClick={() => {
                              setSelectedGeo(sig.geometryType);
                              setSelectedHz(sig.frequency);
                              setIntention(sig.intention);
                              setElement(sig.element);
                              setFrequency(sig.frequency);
                              setGlobalGeometry(sig.geometryType);
                              setActiveTab('sigil_forge');
                            }}
                            className="text-[10px] font-mono text-orange-400 hover:text-orange-300 font-bold cursor-pointer"
                          >
                            RESTORE →
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Saved Altar Offerings Gallery Preview */}
            {altarSnapshots.length > 0 && (
              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-mono text-xs uppercase text-white/60">
                    SAVED ALTAR PHOTOGRAPHS ({altarSnapshots.length}):
                  </h4>
                  <button
                    onClick={() => setActiveTab('altar_studio')}
                    className="text-xs font-mono text-orange-400 hover:underline"
                  >
                    Open Altar Studio →
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {altarSnapshots.map(altar => (
                    <div
                      key={altar.id}
                      onClick={() => setActiveTab('altar_studio')}
                      className="group cursor-pointer aspect-video rounded-lg overflow-hidden border border-white/10 relative"
                    >
                      <img src={altar.imageUrl} alt={altar.title} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2">
                        <span className="text-[10px] font-serif font-bold text-white truncate">
                          {altar.title}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FULL SCREEN CEREMONIAL RITUAL HOLOGRAM MODAL */}
      {isFullscreenHologram && (
        <div
          id="fullscreen-ritual-overlay"
          className={`fixed inset-0 z-50 flex flex-col justify-between transition-colors duration-500 overflow-hidden select-none p-4 sm:p-8 ${
            isCandleZenMode ? 'bg-black' : 'bg-[#030303]/98 backdrop-blur-2xl'
          }`}
          style={{
            boxShadow: `inset 0 0 120px ${activeColor}20`,
          }}
        >
          {/* Top Ceremonial Navigation Bar */}
          <div className={`flex flex-wrap items-center justify-between gap-4 transition-opacity duration-300 ${isCandleZenMode ? 'opacity-20 hover:opacity-100' : 'opacity-100'}`}>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-md">
                <span className="h-2.5 w-2.5 rounded-full animate-ping" style={{ backgroundColor: activeColor }} />
                <span className="font-mono text-xs font-bold tracking-wider text-white">
                  LUCIFERA_OS // CEREMONIAL HOLOGRAM
                </span>
                <span
                  className="font-mono text-xs font-semibold px-2 py-0.5 rounded border ml-1"
                  style={{ borderColor: activeColor, color: activeColor, backgroundColor: `${activeColor}15` }}
                >
                  {selectedHz}Hz
                </span>
              </div>

              <div className="hidden md:flex items-center gap-1.5 text-xs font-mono text-white/60">
                <span className="font-serif font-bold text-white text-sm">{currentGeoDef.name}</span>
                <span>({currentGeoDef.symbol})</span>
              </div>
            </div>

            {/* Top Center: Intention */}
            <div className="hidden lg:block text-center max-w-md">
              <p className="font-serif text-sm font-semibold text-white/90 truncate">
                "{activeSigil?.intention || intention}"
              </p>
            </div>

            {/* Top Right Controls */}
            <div className="flex items-center gap-2">
              {/* Sound Drone Toggle */}
              <button
                type="button"
                onClick={toggleAudioHum}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border ${
                  isAudioHumming
                    ? 'bg-orange-500/20 text-orange-300 border-orange-500/60 shadow-lg'
                    : 'bg-white/5 text-white/60 hover:text-white border-white/10'
                }`}
                title="Toggle Sacred Harmonic Audio Hum (SPACE)"
              >
                {isAudioHumming ? <Volume2 className="h-4 w-4 text-orange-400 animate-pulse" /> : <VolumeX className="h-4 w-4" />}
                <span className="hidden sm:inline">{isAudioHumming ? 'HUM ACTIVE' : 'HUM MUTE'}</span>
              </button>

              {/* Breath Guide Toggle */}
              <button
                type="button"
                onClick={() => setIsBreathGuideActive(!isBreathGuideActive)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border ${
                  isBreathGuideActive
                    ? 'bg-purple-500/20 text-purple-300 border-purple-500/60 shadow'
                    : 'bg-white/5 text-white/60 hover:text-white border-white/10'
                }`}
                title="Toggle Box Breathing Rhythm Guidance"
              >
                <Activity className="h-4 w-4 text-purple-400" />
                <span className="hidden sm:inline">PACER</span>
              </button>

              {/* Candlelit Zen Mode */}
              <button
                type="button"
                onClick={() => setIsCandleZenMode(!isCandleZenMode)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border ${
                  isCandleZenMode
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/60 shadow'
                    : 'bg-white/5 text-white/60 hover:text-white border-white/10'
                }`}
                title="Toggle Candlelit Zen Mode (Dim UI)"
              >
                {isCandleZenMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
                <span className="hidden sm:inline">{isCandleZenMode ? 'CANDLELIT' : 'ZEN'}</span>
              </button>

              {/* Exit Full Screen */}
              <button
                id="exit-fullscreen-ritual-btn"
                type="button"
                onClick={() => setIsFullscreenHologram(false)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border border-white/20 bg-white/10 hover:bg-white/20 text-white shadow"
                title="Exit Full Screen View (ESC)"
              >
                <Minimize2 className="h-4 w-4 text-orange-400" />
                <span>EXIT</span>
              </button>
            </div>
          </div>

          {/* Central Ceremonial Hologram Stage */}
          <div className="relative flex-1 flex flex-col items-center justify-center my-2 sm:my-4">
            {/* Ambient Background Aura Glow */}
            <div
              className="absolute h-96 w-96 sm:h-[500px] sm:w-[500px] rounded-full blur-3xl opacity-20 pointer-events-none transition-all duration-1000"
              style={{
                backgroundColor: activeColor,
                transform: breathPhase === 'Inhale' ? 'scale(1.2)' : breathPhase === 'Exhale' ? 'scale(0.85)' : 'scale(1)',
              }}
            />

            {/* Left / Right Quick Cycle Buttons */}
            <div className={`absolute inset-x-2 sm:inset-x-8 flex items-center justify-between pointer-events-none transition-opacity duration-300 ${isCandleZenMode ? 'opacity-10 hover:opacity-100' : 'opacity-80'}`}>
              <button
                type="button"
                onClick={() => {
                  const geoKeys = Object.keys(SACRED_GEOMETRIES) as SacredGeometryId[];
                  const curIdx = geoKeys.indexOf(selectedGeo);
                  const prevGeo = geoKeys[(curIdx - 1 + geoKeys.length) % geoKeys.length];
                  handleSelectGeometry(prevGeo);
                }}
                className="p-3 sm:p-4 rounded-full border border-white/20 bg-black/60 hover:bg-black/90 text-white/80 hover:text-white backdrop-blur-xl transition-all cursor-pointer pointer-events-auto shadow-2xl hover:scale-110"
                title="Previous Sacred Geometry (Left Arrow)"
              >
                <ChevronLeft className="h-6 w-6 sm:h-8 sm:w-8 text-orange-400" />
              </button>

              <button
                type="button"
                onClick={() => {
                  const geoKeys = Object.keys(SACRED_GEOMETRIES) as SacredGeometryId[];
                  const curIdx = geoKeys.indexOf(selectedGeo);
                  const nextGeo = geoKeys[(curIdx + 1) % geoKeys.length];
                  handleSelectGeometry(nextGeo);
                }}
                className="p-3 sm:p-4 rounded-full border border-white/20 bg-black/60 hover:bg-black/90 text-white/80 hover:text-white backdrop-blur-xl transition-all cursor-pointer pointer-events-auto shadow-2xl hover:scale-110"
                title="Next Sacred Geometry (Right Arrow)"
              >
                <ChevronRight className="h-6 w-6 sm:h-8 sm:w-8 text-orange-400" />
              </button>
            </div>

            {/* Majestic Hologram Disc */}
            <div
              className="relative flex h-72 w-72 sm:h-96 sm:w-96 md:h-[440px] md:w-[440px] items-center justify-center rounded-full border p-8 transition-all duration-700 select-none shadow-2xl"
              style={{
                borderColor: activeColor,
                backgroundColor: '#050505',
                boxShadow: `0 0 80px ${activeColor}40, inset 0 0 50px rgba(0,0,0,0.95)`,
                transform: isBreathGuideActive
                  ? breathPhase === 'Inhale'
                    ? 'scale(1.04)'
                    : breathPhase === 'Exhale'
                    ? 'scale(0.96)'
                    : 'scale(1)'
                  : 'scale(1)',
              }}
            >
              {/* Outer Breathing Pulse Ring */}
              {isBreathGuideActive && (
                <div
                  className="absolute -inset-4 sm:-inset-6 rounded-full border border-dashed transition-all duration-1000 pointer-events-none opacity-40"
                  style={{
                    borderColor: activeColor,
                    transform: breathPhase === 'Inhale' ? 'scale(1.08) rotate(15deg)' : breathPhase === 'Exhale' ? 'scale(0.95) rotate(-15deg)' : 'scale(1)',
                  }}
                />
              )}

              <SacredGeometryDisplay
                type={selectedGeo}
                color={activeColor}
                size={typeof window !== 'undefined' && window.innerWidth < 640 ? 230 : 320}
                animate={true}
                opacity={0.98}
              />
            </div>

            {/* Philosophical Text & Breath Pacer Label */}
            <div className="mt-4 sm:mt-6 text-center max-w-xl z-10 px-4">
              <div className="flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest text-orange-400 font-bold">
                <span>{currentGeoDef.name}</span>
                <span>•</span>
                <span>{selectedHz}Hz HARMONIC</span>
              </div>

              <h3 className="mt-1 font-serif text-lg sm:text-2xl font-bold text-white drop-shadow-md">
                "{activeSigil?.intention || intention}"
              </h3>

              {isBreathGuideActive ? (
                <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/70 px-4 py-1 font-mono text-xs font-bold text-white shadow-lg backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: activeColor }} />
                  <span className="tracking-widest uppercase">
                    BREATHE: {breathPhase}
                  </span>
                </div>
              ) : (
                <p className="mt-1 text-xs sm:text-sm font-mono text-white/60 line-clamp-2">
                  {currentGeoDef.philosophicalPrinciple}
                </p>
              )}
            </div>
          </div>

          {/* Bottom Ceremonial Matrix Controls */}
          <div className={`space-y-3 transition-opacity duration-300 ${isCandleZenMode ? 'opacity-20 hover:opacity-100' : 'opacity-100'}`}>
            {/* Quick Geometry Selector Carousel */}
            <div className="flex items-center justify-center gap-1.5 overflow-x-auto py-1 px-2 no-scrollbar">
              {(Object.keys(SACRED_GEOMETRIES) as SacredGeometryId[]).map(gId => {
                const def = SACRED_GEOMETRIES[gId];
                const isSel = selectedGeo === gId;
                return (
                  <button
                    key={gId}
                    type="button"
                    onClick={() => handleSelectGeometry(gId)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs transition-all cursor-pointer whitespace-nowrap border shrink-0 ${
                      isSel
                        ? 'bg-white/20 text-white font-bold border-white/50 shadow-lg scale-105'
                        : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border-white/10'
                    }`}
                    style={isSel ? { borderColor: activeColor, color: activeColor } : {}}
                  >
                    <span>{def.symbol}</span>
                    <span>{def.name.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>

            {/* Solfeggio & Harmonic Tuning Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                <span className="text-[10px] font-mono text-white/40 uppercase shrink-0">FREQ:</span>
                {[93, 7.83, 40, 44, 111, 432, 528, 639, 741, 852, 963].map(hz => (
                  <button
                    key={hz}
                    type="button"
                    onClick={() => handleSelectFrequency(hz)}
                    className={`px-2 py-0.5 rounded text-[11px] font-mono transition-all cursor-pointer shrink-0 border ${
                      selectedHz === hz
                        ? 'border-orange-500 bg-orange-500/30 text-orange-300 font-bold'
                        : 'border-white/10 bg-white/5 text-white/60 hover:text-white'
                    }`}
                  >
                    {hz === 93 ? '⚡ 93Hz' : `${hz}Hz`}
                  </button>
                ))}
              </div>

              {/* Consecration Chime & Keyboard Shortcuts Helper */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    ritualAudio.playConsecrationBurst();
                    try {
                      confetti({
                        particleCount: 70,
                        spread: 80,
                        origin: { y: 0.5 },
                        colors: [activeColor, '#f97316', '#fbbf24', '#c084fc', '#ffffff'],
                      });
                    } catch {}
                  }}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-xl border border-emerald-500/50 bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-300 text-xs font-mono font-bold transition-all cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>CONSECRATE PULSE</span>
                </button>

                <span className="hidden xl:inline text-[10px] font-mono text-white/40">
                  [ESC] Exit • [←/→] Flip Matrix • [SPACE] Hum
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
