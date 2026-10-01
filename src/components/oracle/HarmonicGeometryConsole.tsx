import React, { useState, useEffect } from 'react';
import { useTerminalStore } from '../../store/useTerminalStore';
import { SACRED_FREQUENCIES, SACRED_GEOMETRIES } from '../../lib/sacredHarmonics';
import { SacredGeometryDisplay } from './SacredGeometryDisplay';
import { SacredGeometryId, FrequencyDefinition, SacredGeometryDefinition } from '../../types/terminal';
import { ritualAudio } from '../../lib/audioSynthesizer';
import {
  Volume2,
  VolumeX,
  Sparkles,
  Zap,
  Flame,
  Radio,
  Compass,
  Layers,
  Check,
  ChevronRight,
  ChevronLeft,
  Info,
  Maximize2,
  Minimize2,
  Moon,
  Sun,
  Activity,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface HarmonicGeometryConsoleProps {
  compact?: boolean;
  showVisualizer?: boolean;
}

export const HarmonicGeometryConsole: React.FC<HarmonicGeometryConsoleProps> = ({
  compact = false,
  showVisualizer = true,
}) => {
  const {
    activeFrequency,
    activeGeometry,
    isAudioHumming,
    activeThemeConfig,
    setFrequency,
    setGeometry,
    toggleAudioHum,
    addLog,
  } = useTerminalStore();

  const [frequencyCategory, setFrequencyCategory] = useState<'All' | 'Occult & Will' | 'Brainwave & Earth' | 'Solfeggio Core' | 'High Celestial'>('All');
  const [activeTab, setActiveTab] = useState<'frequencies' | 'geometries'>('frequencies');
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
      const currentIdx = geoKeys.indexOf(activeGeometry);

      if (e.key === 'Escape') {
        setIsFullscreenHologram(false);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        const nextGeo = geoKeys[(currentIdx + 1) % geoKeys.length];
        setGeometry(nextGeo);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        const prevGeo = geoKeys[(currentIdx - 1 + geoKeys.length) % geoKeys.length];
        setGeometry(prevGeo);
      } else if (e.key === ' ') {
        e.preventDefault();
        toggleAudioHum();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreenHologram, activeGeometry, isAudioHumming]);

  const currentFreqDef = SACRED_FREQUENCIES.find(f => f.hz === activeFrequency) || {
    hz: activeFrequency,
    name: 'Harmonic Oscillation',
    category: 'Occult & Will',
    chakraOrRealm: 'Aetheric Portal',
    description: 'Custom vibrational frequency aligned with user intention.',
    color: activeThemeConfig.accentColor,
    isSpecial: true,
  };

  const currentGeoDef = SACRED_GEOMETRIES[activeGeometry] || SACRED_GEOMETRIES.flower_of_life;

  const filteredFrequencies = frequencyCategory === 'All'
    ? SACRED_FREQUENCIES
    : SACRED_FREQUENCIES.filter(f => f.category === frequencyCategory);

  const handleSelectFrequency = (freq: FrequencyDefinition) => {
    setFrequency(freq.hz);
    if (!isAudioHumming) {
      toggleAudioHum();
    }
  };

  const handleSelectGeometry = (geoId: SacredGeometryId) => {
    setGeometry(geoId);
    try {
      confetti({
        particleCount: 25,
        spread: 45,
        origin: { y: 0.6 },
        colors: [activeThemeConfig.accentColor, '#c084fc', '#38bdf8'],
      });
    } catch {
      // fallback
    }
  };

  return (
    <div
      className="rounded-2xl border bg-black/70 backdrop-blur-md p-4 sm:p-6 transition-all shadow-2xl relative overflow-hidden"
      style={{
        borderColor: activeThemeConfig.accentBorder,
        boxShadow: `0 0 35px ${activeThemeConfig.accentBg}`,
      }}
    >
      {/* Background subtle geometry watermark */}
      <div className="pointer-events-none absolute -right-12 -top-12 opacity-10 blur-[1px]">
        <SacredGeometryDisplay type={activeGeometry} color={activeThemeConfig.accentColor} size={280} animate={true} />
      </div>

      {/* Header Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider" style={{ color: activeThemeConfig.accentColor }}>
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            <span>HARMONIC RESONATOR & SACRED GEOMETRY ENGINE</span>
          </div>
          <h2 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <span>Harmonic_Matrix //</span>
            <span className="font-mono text-sm sm:text-base font-semibold px-2.5 py-0.5 rounded border border-white/15 bg-white/5" style={{ color: activeThemeConfig.accentColor }}>
              {activeFrequency}Hz
            </span>
            <span className="font-mono text-xs sm:text-sm text-white/50">✦ {currentGeoDef.name}</span>
          </h2>
        </div>

        {/* Audio Toggle & Quick Info */}
        <div className="flex items-center gap-2 font-mono text-xs">
          <button
            onClick={toggleAudioHum}
            className={`flex items-center gap-2 rounded-lg border px-3.5 py-2 font-bold transition-all cursor-pointer ${
              isAudioHumming
                ? 'bg-orange-500/20 text-orange-300 border-orange-500/50 shadow-lg shadow-orange-500/20 animate-pulse'
                : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white'
            }`}
            style={isAudioHumming ? { borderColor: activeThemeConfig.accentColor, color: activeThemeConfig.accentColor } : {}}
          >
            {isAudioHumming ? (
              <>
                <Volume2 className="h-4 w-4" />
                <span>HUMMING: {activeFrequency}Hz</span>
              </>
            ) : (
              <>
                <VolumeX className="h-4 w-4" />
                <span>START SOUND DRONE</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mode Selector Tabs (Frequencies vs Geometries) */}
      <div className="relative z-10 mt-4 flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('frequencies')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeTab === 'frequencies'
                ? 'bg-white/15 text-white border border-white/20'
                : 'text-white/50 hover:text-white hover:bg-white/5'
            }`}
            style={activeTab === 'frequencies' ? { color: activeThemeConfig.accentColor, borderColor: activeThemeConfig.accentBorder } : {}}
          >
            <Radio className="h-3.5 w-3.5" />
            <span>SACRED FREQUENCIES ({SACRED_FREQUENCIES.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('geometries')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeTab === 'geometries'
                ? 'bg-white/15 text-white border border-white/20'
                : 'text-white/50 hover:text-white hover:bg-white/5'
            }`}
            style={activeTab === 'geometries' ? { color: activeThemeConfig.accentColor, borderColor: activeThemeConfig.accentBorder } : {}}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>SACRED GEOMETRIES ({Object.keys(SACRED_GEOMETRIES).length})</span>
          </button>
        </div>

        {/* Highlight 93Hz badge */}
        <button
          onClick={() => {
            setFrequency(93);
            if (!isAudioHumming) toggleAudioHum();
          }}
          className={`hidden sm:flex items-center gap-1.5 text-[11px] font-mono font-bold px-2.5 py-1 rounded border transition-all cursor-pointer ${
            activeFrequency === 93
              ? 'bg-orange-500/30 text-orange-300 border-orange-500 shadow-md shadow-orange-500/30'
              : 'border-orange-500/30 text-orange-400 bg-orange-500/10 hover:bg-orange-500/20'
          }`}
        >
          <Zap className="h-3 w-3 animate-bounce" />
          <span>93Hz THELEMA WILL</span>
        </button>
      </div>

      {/* Main Interactive Grid */}
      <div className="relative z-10 mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left / Center Selection Area */}
        <div className="lg:col-span-8 space-y-4">
          {activeTab === 'frequencies' ? (
            <>
              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                {(['All', 'Occult & Will', 'Brainwave & Earth', 'Solfeggio Core', 'High Celestial'] as const).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFrequencyCategory(cat)}
                    className={`px-2.5 py-1 rounded border transition-all cursor-pointer ${
                      frequencyCategory === cat
                        ? 'border-white/30 bg-white/20 text-white font-semibold'
                        : 'border-white/5 bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* 93Hz Special Banner if looking at Occult or All */}
              {(frequencyCategory === 'All' || frequencyCategory === 'Occult & Will') && (
                <div
                  onClick={() => handleSelectFrequency(SACRED_FREQUENCIES[0])}
                  className={`group cursor-pointer rounded-xl border p-3.5 transition-all flex items-center justify-between ${
                    activeFrequency === 93
                      ? 'border-orange-500/80 bg-orange-500/20 shadow-lg shadow-orange-500/20'
                      : 'border-orange-500/30 bg-orange-500/5 hover:border-orange-500/60 hover:bg-orange-500/10'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-orange-500/40 bg-orange-500/20 text-orange-400 font-mono font-black text-sm">
                      93
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-serif font-bold text-white text-sm sm:text-base">
                          93Hz // Thelemic Sovereign Will & Agape Love
                        </h4>
                        <span className="text-[9px] font-mono uppercase px-1.5 py-0.2 rounded bg-orange-500/30 text-orange-300 border border-orange-500/40">
                          SUPREME OCCULT
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-white/70 line-clamp-1">
                        Empowers focused intention, sovereign will, and divine creative authority.
                      </p>
                    </div>
                  </div>
                  <div className="text-right font-mono text-xs text-orange-400 shrink-0 flex items-center gap-1">
                    <span>{activeFrequency === 93 ? 'ACTIVE' : 'TUNE'}</span>
                    <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              )}

              {/* Frequency Grid Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                {filteredFrequencies.map(freq => {
                  const isActive = activeFrequency === freq.hz;
                  return (
                    <button
                      key={freq.hz}
                      onClick={() => handleSelectFrequency(freq)}
                      className={`group relative flex flex-col justify-between rounded-xl border p-3 text-left transition-all cursor-pointer ${
                        isActive
                          ? 'border-white/50 bg-white/15 shadow-md'
                          : 'border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10'
                      }`}
                      style={
                        isActive
                          ? {
                              borderColor: freq.color,
                              backgroundColor: `${freq.color}15`,
                              boxShadow: `0 0 15px ${freq.color}30`,
                            }
                          : {}
                      }
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-base sm:text-lg font-bold text-white group-hover:text-white flex items-center gap-1">
                          <span>{freq.hz}</span>
                          <span className="text-[10px] text-white/50">Hz</span>
                        </span>
                        {isActive ? (
                          <div
                            className="flex h-4 w-4 items-center justify-center rounded-full text-black font-bold text-[9px]"
                            style={{ backgroundColor: freq.color }}
                          >
                            ✓
                          </div>
                        ) : (
                          <span className="text-[9px] font-mono text-white/30 group-hover:text-white/60">
                            {freq.chakraOrRealm.split(' ')[0]}
                          </span>
                        )}
                      </div>
                      <div className="mt-2">
                        <div
                          className="font-medium text-[11px] leading-tight line-clamp-1 text-white/90"
                          style={isActive ? { color: freq.color } : {}}
                        >
                          {freq.name.split('//')[0].split('(')[0]}
                        </div>
                        <div className="mt-0.5 text-[9px] font-mono text-white/40 line-clamp-1">
                          {freq.category}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            /* Sacred Geometries Grid Buttons */
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {(Object.values(SACRED_GEOMETRIES) as SacredGeometryDefinition[]).map(geo => {
                const isActive = activeGeometry === geo.id;
                return (
                  <button
                    key={geo.id}
                    onClick={() => handleSelectGeometry(geo.id)}
                    className={`group relative flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all cursor-pointer overflow-hidden ${
                      isActive
                        ? 'border-white/50 bg-white/15 shadow-md'
                        : 'border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10'
                    }`}
                    style={
                      isActive
                        ? {
                            borderColor: activeThemeConfig.accentColor,
                            backgroundColor: activeThemeConfig.accentBg,
                            boxShadow: `0 0 15px ${activeThemeConfig.accentBg}`,
                          }
                        : {}
                    }
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{geo.symbol}</span>
                        <span className="text-[10px] font-mono uppercase px-1.5 py-0.2 rounded bg-white/10 text-white/60">
                          {geo.element}
                        </span>
                      </div>
                      {isActive && (
                        <div
                          className="flex h-4 w-4 items-center justify-center rounded-full text-black font-bold text-[9px]"
                          style={{ backgroundColor: activeThemeConfig.accentColor }}
                        >
                          ✓
                        </div>
                      )}
                    </div>

                    <div className="my-2 flex items-center justify-center py-1">
                      <SacredGeometryDisplay
                        type={geo.id}
                        color={isActive ? activeThemeConfig.accentColor : '#ffffff'}
                        size={60}
                        animate={isActive}
                        opacity={isActive ? 0.9 : 0.4}
                      />
                    </div>

                    <div>
                      <h4
                        className="font-serif text-sm font-bold text-white group-hover:text-white"
                        style={isActive ? { color: activeThemeConfig.accentColor } : {}}
                      >
                        {geo.name}
                      </h4>
                      <p className="mt-0.5 text-[10px] text-white/50 line-clamp-1 font-mono">
                        {geo.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Info & Live Harmonic Visualizer */}
        <div className="lg:col-span-4 flex flex-col justify-between rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-[10px] font-mono text-white/40 uppercase">ACTIVE HARMONIC MATRIX</span>
              <button
                type="button"
                onClick={() => setIsFullscreenHologram(true)}
                className="flex items-center gap-1 text-[10px] font-mono font-bold text-orange-400 hover:text-orange-300 px-2 py-0.5 rounded bg-orange-500/10 border border-orange-500/30 transition-all cursor-pointer hover:scale-105"
                title="Open Full Screen Ritual View"
              >
                <Maximize2 className="h-3 w-3" />
                <span>FULL SCREEN</span>
              </button>
            </div>

            {/* Geometry Animated Centerpiece */}
            <div
              onClick={() => setIsFullscreenHologram(true)}
              className="my-4 flex flex-col items-center justify-center rounded-lg border border-white/10 bg-black/40 p-4 relative overflow-hidden cursor-pointer group"
              title="Click to expand to Full Screen Ritual Mode"
            >
              <div className="absolute inset-0 bg-radial from-white/5 to-transparent pointer-events-none" />
              <SacredGeometryDisplay
                type={activeGeometry}
                color={activeThemeConfig.accentColor}
                size={140}
                animate={true}
              />
              <div className="mt-3 text-center">
                <span className="font-serif font-bold text-white text-base group-hover:text-orange-300 transition-colors">
                  {currentGeoDef.name}
                </span>
                <p className="text-[10px] font-mono text-white/50">
                  {currentGeoDef.ratioOrFormula}
                </p>
              </div>
              <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="font-mono text-xs font-bold text-orange-400 flex items-center gap-1 bg-black/80 px-3 py-1.5 rounded-lg border border-orange-500/40">
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>EXPAND FULL SCREEN</span>
                </span>
              </div>
            </div>

            {/* Frequency Metadata Breakdown */}
            <div className="space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between rounded border border-white/10 bg-white/5 p-2">
                <span className="text-white/40 text-[11px]">CALIBRATION:</span>
                <span className="font-bold text-sm" style={{ color: currentFreqDef.color }}>
                  {activeFrequency} Hz
                </span>
              </div>
              <div className="flex items-center justify-between rounded border border-white/10 bg-white/5 p-2">
                <span className="text-white/40 text-[11px]">CHAKRA / REALM:</span>
                <span className="text-white text-[11px] font-semibold text-right">
                  {currentFreqDef.chakraOrRealm}
                </span>
              </div>
              <div className="rounded border border-white/10 bg-white/5 p-2.5 text-[11px] text-white/70 leading-relaxed">
                <span className="font-bold text-white block mb-1">Metaphysical Property:</span>
                {currentFreqDef.description}
              </div>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-2">
            <button
              onClick={() => setIsFullscreenHologram(true)}
              className="w-full flex items-center justify-center gap-2 rounded-lg border border-orange-500/60 bg-orange-500/20 hover:bg-orange-500/30 px-3 py-2 text-xs font-mono font-bold text-orange-300 transition-all cursor-pointer shadow-md hover:scale-101"
            >
              <Maximize2 className="h-3.5 w-3.5 text-orange-400" />
              <span>FULL SCREEN RITUAL HOLOGRAM</span>
            </button>
            <button
              onClick={() => {
                setFrequency(93);
                setGeometry('unicursal_hexagram');
                if (!isAudioHumming) toggleAudioHum();
                addLog('ritual', '⚡ Consecrated 93 Current: 93Hz + Thelemic Unicursal Hexagram');
              }}
              className="w-full flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 px-3 py-2 text-xs font-mono text-white/80 hover:text-white transition-all cursor-pointer"
            >
              <Zap className="h-3.5 w-3.5 text-orange-400" />
              <span>ALIGN 93 CURRENT (93Hz + UNICURSAL)</span>
            </button>
          </div>
        </div>
      </div>

      {/* FULL SCREEN CEREMONIAL RITUAL HOLOGRAM MODAL */}
      {isFullscreenHologram && (
        <div
          id="fullscreen-console-ritual-overlay"
          className={`fixed inset-0 z-50 flex flex-col justify-between transition-colors duration-500 overflow-hidden select-none p-4 sm:p-8 ${
            isCandleZenMode ? 'bg-black' : 'bg-[#030303]/98 backdrop-blur-2xl'
          }`}
          style={{
            boxShadow: `inset 0 0 120px ${activeThemeConfig.accentColor}20`,
          }}
        >
          {/* Top Ceremonial Navigation Bar */}
          <div className={`flex flex-wrap items-center justify-between gap-4 transition-opacity duration-300 ${isCandleZenMode ? 'opacity-20 hover:opacity-100' : 'opacity-100'}`}>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-md">
                <span className="h-2.5 w-2.5 rounded-full animate-ping" style={{ backgroundColor: activeThemeConfig.accentColor }} />
                <span className="font-mono text-xs font-bold tracking-wider text-white">
                  LUCIFERA_OS // SACRED MATRIX
                </span>
                <span
                  className="font-mono text-xs font-semibold px-2 py-0.5 rounded border ml-1"
                  style={{ borderColor: activeThemeConfig.accentColor, color: activeThemeConfig.accentColor, backgroundColor: `${activeThemeConfig.accentColor}15` }}
                >
                  {activeFrequency}Hz
                </span>
              </div>

              <div className="hidden md:flex items-center gap-1.5 text-xs font-mono text-white/60">
                <span className="font-serif font-bold text-white text-sm">{currentGeoDef.name}</span>
                <span>({currentGeoDef.symbol})</span>
              </div>
            </div>

            {/* Top Center */}
            <div className="hidden lg:block text-center max-w-md">
              <p className="font-serif text-sm font-semibold text-white/90 truncate">
                {currentFreqDef.chakraOrRealm} • {currentGeoDef.philosophicalPrinciple}
              </p>
            </div>

            {/* Top Right Controls */}
            <div className="flex items-center gap-2">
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

              <button
                type="button"
                onClick={() => setIsCandleZenMode(!isCandleZenMode)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border ${
                  isCandleZenMode
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/60 shadow'
                    : 'bg-white/5 text-white/60 hover:text-white border-white/10'
                }`}
                title="Toggle Candlelit Zen Mode"
              >
                {isCandleZenMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
                <span className="hidden sm:inline">{isCandleZenMode ? 'CANDLELIT' : 'ZEN'}</span>
              </button>

              <button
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
            <div
              className="absolute h-96 w-96 sm:h-[500px] sm:w-[500px] rounded-full blur-3xl opacity-20 pointer-events-none transition-all duration-1000"
              style={{
                backgroundColor: activeThemeConfig.accentColor,
                transform: breathPhase === 'Inhale' ? 'scale(1.2)' : breathPhase === 'Exhale' ? 'scale(0.85)' : 'scale(1)',
              }}
            />

            {/* Left / Right Navigation */}
            <div className={`absolute inset-x-2 sm:inset-x-8 flex items-center justify-between pointer-events-none transition-opacity duration-300 ${isCandleZenMode ? 'opacity-10 hover:opacity-100' : 'opacity-80'}`}>
              <button
                type="button"
                onClick={() => {
                  const geoKeys = Object.keys(SACRED_GEOMETRIES) as SacredGeometryId[];
                  const curIdx = geoKeys.indexOf(activeGeometry);
                  const prevGeo = geoKeys[(curIdx - 1 + geoKeys.length) % geoKeys.length];
                  setGeometry(prevGeo);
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
                  const curIdx = geoKeys.indexOf(activeGeometry);
                  const nextGeo = geoKeys[(curIdx + 1) % geoKeys.length];
                  setGeometry(nextGeo);
                }}
                className="p-3 sm:p-4 rounded-full border border-white/20 bg-black/60 hover:bg-black/90 text-white/80 hover:text-white backdrop-blur-xl transition-all cursor-pointer pointer-events-auto shadow-2xl hover:scale-110"
                title="Next Sacred Geometry (Right Arrow)"
              >
                <ChevronRight className="h-6 w-6 sm:h-8 sm:w-8 text-orange-400" />
              </button>
            </div>

            {/* Majestic Disc */}
            <div
              className="relative flex h-72 w-72 sm:h-96 sm:w-96 md:h-[440px] md:w-[440px] items-center justify-center rounded-full border p-8 transition-all duration-700 select-none shadow-2xl"
              style={{
                borderColor: activeThemeConfig.accentColor,
                backgroundColor: '#050505',
                boxShadow: `0 0 80px ${activeThemeConfig.accentColor}40, inset 0 0 50px rgba(0,0,0,0.95)`,
                transform: isBreathGuideActive
                  ? breathPhase === 'Inhale'
                    ? 'scale(1.04)'
                    : breathPhase === 'Exhale'
                    ? 'scale(0.96)'
                    : 'scale(1)'
                  : 'scale(1)',
              }}
            >
              {isBreathGuideActive && (
                <div
                  className="absolute -inset-4 sm:-inset-6 rounded-full border border-dashed transition-all duration-1000 pointer-events-none opacity-40"
                  style={{
                    borderColor: activeThemeConfig.accentColor,
                    transform: breathPhase === 'Inhale' ? 'scale(1.08) rotate(15deg)' : breathPhase === 'Exhale' ? 'scale(0.95) rotate(-15deg)' : 'scale(1)',
                  }}
                />
              )}

              <SacredGeometryDisplay
                type={activeGeometry}
                color={activeThemeConfig.accentColor}
                size={typeof window !== 'undefined' && window.innerWidth < 640 ? 230 : 320}
                animate={true}
                opacity={0.98}
              />
            </div>

            {/* Text & Breath Label */}
            <div className="mt-4 sm:mt-6 text-center max-w-xl z-10 px-4">
              <div className="flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest text-orange-400 font-bold">
                <span>{currentGeoDef.name}</span>
                <span>•</span>
                <span>{activeFrequency}Hz HARMONIC</span>
              </div>

              <h3 className="mt-1 font-serif text-lg sm:text-2xl font-bold text-white drop-shadow-md">
                {currentGeoDef.philosophicalPrinciple}
              </h3>

              {isBreathGuideActive && (
                <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/70 px-4 py-1 font-mono text-xs font-bold text-white shadow-lg backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: activeThemeConfig.accentColor }} />
                  <span className="tracking-widest uppercase">
                    BREATHE: {breathPhase}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Controls */}
          <div className={`space-y-3 transition-opacity duration-300 ${isCandleZenMode ? 'opacity-20 hover:opacity-100' : 'opacity-100'}`}>
            <div className="flex items-center justify-center gap-1.5 overflow-x-auto py-1 px-2 no-scrollbar">
              {(Object.keys(SACRED_GEOMETRIES) as SacredGeometryId[]).map(gId => {
                const def = SACRED_GEOMETRIES[gId];
                const isSel = activeGeometry === gId;
                return (
                  <button
                    key={gId}
                    type="button"
                    onClick={() => setGeometry(gId)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs transition-all cursor-pointer whitespace-nowrap border shrink-0 ${
                      isSel
                        ? 'bg-white/20 text-white font-bold border-white/50 shadow-lg scale-105'
                        : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border-white/10'
                    }`}
                    style={isSel ? { borderColor: activeThemeConfig.accentColor, color: activeThemeConfig.accentColor } : {}}
                  >
                    <span>{def.symbol}</span>
                    <span>{def.name.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                <span className="text-[10px] font-mono text-white/40 uppercase shrink-0">FREQ:</span>
                {[93, 7.83, 40, 44, 111, 432, 528, 639, 741, 852, 963].map(hz => (
                  <button
                    key={hz}
                    type="button"
                    onClick={() => {
                      setFrequency(hz);
                      ritualAudio.playFrequencyTuneChime(hz);
                    }}
                    className={`px-2 py-0.5 rounded text-[11px] font-mono transition-all cursor-pointer shrink-0 border ${
                      activeFrequency === hz
                        ? 'border-orange-500 bg-orange-500/30 text-orange-300 font-bold'
                        : 'border-white/10 bg-white/5 text-white/60 hover:text-white'
                    }`}
                  >
                    {hz === 93 ? '⚡ 93Hz' : `${hz}Hz`}
                  </button>
                ))}
              </div>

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
                        colors: [activeThemeConfig.accentColor, '#f97316', '#fbbf24', '#c084fc', '#ffffff'],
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
