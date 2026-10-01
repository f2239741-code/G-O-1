import React, { useState } from 'react';
import { useOracleStore } from '../../store/useOracleStore';
import { useUserStore } from '../../store/useUserStore';
import { useTerminalStore } from '../../store/useTerminalStore';
import { TAROT_SPREADS } from '../../lib/tarotData';
import { TarotCardDisplay } from './TarotCardDisplay';
import { SpreadType } from '../../types/oracle';
import { Sparkles, Flame, RefreshCw, Bookmark, Volume2, Share2, Layers, CheckCircle2, Compass, Footprints } from 'lucide-react';
import confetti from 'canvas-confetti';

export const TarotSpreadBoard: React.FC = () => {
  const {
    selectedSpread,
    selectSpread,
    drawnCards,
    activeProphecy,
    isGeneratingReading,
    readingError,
    seekerIntention,
    setIntention,
    drawSpreadCards,
    revealCard,
    revealAllCards,
    generateProphecy,
    resetReading,
  } = useOracleStore();

  const { user, addJournalEntry, burnIgnis } = useUserStore();
  const { activeFrequency, addLog, setActiveView, activeThemeConfig } = useTerminalStore();

  const [savedSuccess, setSavedSuccess] = useState(false);
  const currentSpreadConfig = TAROT_SPREADS.find(s => s.id === selectedSpread) || TAROT_SPREADS[0];

  const handleCastRitual = () => {
    drawSpreadCards(seekerIntention || 'Cosmic Convergence & Vector Revelation');
    addLog('ritual', `✦ Dealt ${currentSpreadConfig.cardCount} sacred arcana for "${seekerIntention || 'General Vector'}"`);
  };

  const handleRequestProphecy = async () => {
    // Ensure all cards are flipped
    revealAllCards();
    const result = await generateProphecy(user.username, activeFrequency);
    if (result) {
      try {
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#f59e0b', '#8b5cf6', '#38bdf8', '#fbbf24'],
        });
      } catch {
        // confetti fallback
      }
      addLog('ritual', '⚡ The Ember Oracle has inscribed the sacred prophecy.');
    }
  };

  const handleSaveToChronicle = () => {
    if (!activeProphecy) return;

    addJournalEntry({
      title: seekerIntention ? `Inquiry: ${seekerIntention}` : `${currentSpreadConfig.name} Revelation`,
      spreadType: currentSpreadConfig.name,
      cards: drawnCards.map(c => `${c.card.name} (${c.isReversed ? 'Reversed' : 'Upright'})`),
      prophecy: activeProphecy,
      tags: ['Divination', currentSpreadConfig.name, 'Lucifera_OS'],
      userNotes: '',
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
    addLog('ritual', '✦ Prophecy permanently preserved in the Tome Chronicle.');
  };

  const allRevealed = drawnCards.length > 0 && drawnCards.every(c => c.revealed);

  return (
    <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-6 text-[#d4d4d8]">
      {/* Top Banner / Spread Selector */}
      <div className="mb-6 rounded-xl border border-white/10 bg-[#0a0a0a] p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] text-orange-400">
              <Sparkles className="h-3.5 w-3.5" />
              <span>DIVINATION CHAMBER // LUCIFERA_OS</span>
            </div>
            <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Sacred Tarot Arcana Conduit
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-white/60">
              Align your intention with the ether. Each card is an encoded quantum vector of destiny.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveView('walkthrough')}
              className="flex items-center gap-1.5 rounded border border-white/10 bg-white/5 hover:bg-white/10 px-2.5 py-1 text-xs font-mono text-white/80 hover:text-white transition-colors cursor-pointer"
              title="Return to 3D Walkthrough Temple"
            >
              <Footprints className="h-3.5 w-3.5" style={{ color: activeThemeConfig.accentColor }} />
              <span className="hidden sm:inline">3D WALK</span>
            </button>
            <button
              onClick={() => setActiveView('sanctuary')}
              className="flex items-center gap-1.5 rounded border border-white/10 bg-white/5 hover:bg-white/10 px-2.5 py-1 text-xs font-mono text-white/80 hover:text-white transition-colors cursor-pointer"
              title="Return to Sanctuary Central Altar"
            >
              <Compass className="h-3.5 w-3.5 text-white/50" />
              <span className="hidden sm:inline">SANCTUARY</span>
            </button>
            <span className="rounded border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-mono font-semibold" style={{ color: activeThemeConfig.accentColor }}>
              {activeFrequency}Hz
            </span>
          </div>
        </div>

        {/* Spread Matrix Switcher */}
        <div className="mt-6">
          <label className="text-[11px] font-mono text-white/40 uppercase mb-2.5 block tracking-widest">
            SELECT SACRED SPREAD MATRIX:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {TAROT_SPREADS.map(spread => {
              const isSelected = selectedSpread === spread.id;
              return (
                <button
                  key={spread.id}
                  onClick={() => selectSpread(spread.id)}
                  className={`flex flex-col justify-between rounded-lg border p-3.5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-orange-500 bg-orange-950/20 text-white shadow-[0_0_10px_rgba(249,115,22,0.2)]'
                      : 'border-white/10 bg-white/5 text-white/60 hover:border-white/20 hover:text-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="font-bold text-orange-400">{spread.cardCount} Cards</span>
                      <span className="text-[10px] text-white/40 uppercase">{spread.requiredTier}</span>
                    </div>
                    <div className="mt-1 font-serif text-sm font-semibold text-white">{spread.name}</div>
                    <div className="mt-1 text-[11px] text-white/50 line-clamp-2 leading-relaxed">{spread.description}</div>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
                    <span className="text-emerald-400 font-semibold">
                      OPEN TO ALL
                    </span>
                    {isSelected && <span className="text-orange-400 font-bold">ACTIVE ✓</span>}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Intention Input & Draw Actions */}
        <div className="mt-6 flex flex-col md:flex-row gap-2.5">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Whisper your inquiry to the flames (e.g., 'What timeline is unfolding in my career?')"
              value={seekerIntention}
              onChange={e => setIntention(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-white/30 focus:border-orange-500/50 focus:outline-none font-mono"
            />
          </div>
          <button
            onClick={handleCastRitual}
            className="flex items-center justify-center gap-2 rounded bg-orange-600 px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black hover:bg-orange-500 transition-all cursor-pointer shrink-0 shadow-[0_0_12px_rgba(249,115,22,0.3)]"
          >
            <Flame className="h-4 w-4" />
            <span>SHUFFLE & DEAL</span>
          </button>
        </div>
      </div>

      {/* The Divination Board / Dealt Cards */}
      {drawnCards.length > 0 && (
        <div className="mb-6 rounded-xl border border-white/10 bg-[#0a0a0a] p-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-white/10 pb-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="font-serif text-xl font-bold text-white">
                {currentSpreadConfig.name}
              </span>
              <span className="rounded bg-white/5 border border-white/10 px-2.5 py-0.5 text-xs font-mono text-orange-400">
                {drawnCards.filter(c => c.revealed).length} / {drawnCards.length} Revealed
              </span>
            </div>

            <div className="flex items-center gap-2">
              {!allRevealed && (
                <button
                  onClick={revealAllCards}
                  className="rounded border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                >
                  Reveal All Cards
                </button>
              )}
              <button
                onClick={resetReading}
                className="flex items-center gap-1 rounded border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono text-white/50 hover:text-white"
              >
                <RefreshCw className="h-3 w-3" /> Reset
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="flex flex-wrap items-center justify-center gap-6 py-4">
            {drawnCards.map((item, idx) => (
              <TarotCardDisplay
                key={idx}
                card={item.card}
                isReversed={item.isReversed}
                revealed={item.revealed}
                positionLabel={item.positionLabel}
                onFlip={() => revealCard(idx)}
                size={drawnCards.length > 5 ? 'sm' : 'md'}
              />
            ))}
          </div>

          {/* Oracle Interpretation Trigger Button */}
          <div className="mt-8 flex flex-col items-center justify-center border-t border-white/10 pt-6">
            <button
              onClick={handleRequestProphecy}
              disabled={isGeneratingReading}
              className="flex items-center gap-2.5 rounded bg-orange-600 px-8 py-3 font-mono text-xs font-bold uppercase tracking-wider text-black shadow-[0_0_15px_rgba(249,115,22,0.35)] hover:bg-orange-500 transition-all disabled:opacity-50 cursor-pointer"
            >
              <Sparkles className={`h-4 w-4 ${isGeneratingReading ? 'animate-spin' : ''}`} />
              <span>
                {isGeneratingReading ? 'ORACLE INSCRIBING PROPHECY...' : 'SUMMON EMBER PROPHECY'}
              </span>
            </button>
            <p className="mt-2 text-[11px] font-mono text-white/40">
              Synthesizes arcana alignments through the Lucifera Gemini 3.7 Flash intelligence matrix.
            </p>
          </div>
        </div>
      )}

      {/* Reading Error Alert */}
      {readingError && (
        <div className="mb-6 rounded-lg border border-red-500/40 bg-red-950/40 p-4 text-xs font-mono text-red-300">
          ⚠️ Oracle Matrix Alert: {readingError}
        </div>
      )}

      {/* Prophecy Presentation Card */}
      {activeProphecy && (
        <div
          id="prophecy-result-chamber"
          className="rounded-xl border border-white/10 bg-[#0a0a0a] p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-orange-400">
                <Flame className="h-3.5 w-3.5" />
                <span>INSCRIBED EMBER DECREE // {activeFrequency}HZ RESONANCE</span>
              </div>
              <h2 className="mt-1 font-serif text-2xl font-bold text-white">
                The Sacred Prophecy of Lucifera
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleSaveToChronicle}
                className="flex items-center gap-1.5 rounded border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-mono text-orange-400 hover:bg-white/10 transition-colors"
              >
                {savedSuccess ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    <span>PRESERVED</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="h-3.5 w-3.5 text-orange-400" />
                    <span>SAVE TO TOME</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Formatted Prophecy Text */}
          <div className="mt-6 space-y-4 text-white/90 leading-relaxed font-sans text-sm md:text-base prose prose-invert max-w-none">
            <div className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-white/80">
              {activeProphecy}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-mono text-white/40">
            <span>SEEKER: {user.username}</span>
            <span>POLYGON VERIFIED • TIMESTAMP: {new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      )}
    </div>
  );
};
