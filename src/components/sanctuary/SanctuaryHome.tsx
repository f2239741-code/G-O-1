import React, { useState } from 'react';
import { useTerminalStore, THEME_VARIANTS } from '../../store/useTerminalStore';
import { useUserStore } from '../../store/useUserStore';
import { useOracleStore } from '../../store/useOracleStore';
import { TAROT_DECK } from '../../lib/tarotData';
import { TarotCardDisplay } from '../oracle/TarotCardDisplay';
import { HarmonicGeometryConsole } from '../oracle/HarmonicGeometryConsole';
import { getAstralPlanetaryHour } from '../../lib/utils';
import { ThemeVariantId } from '../../types/terminal';
import { PUBLISHED_BOOKS } from '../../data/publishedBooks';
import {
  CANONICAL_IDENTITY,
  OFFICIAL_TRANSMISSIONS,
  SOVEREIGN_SYSTEMS,
} from '../../data/canonicalDossier';
import {
  Compass,
  Sparkles,
  Flame,
  Radio,
  BookOpen,
  Layers,
  ArrowRight,
  Shield,
  Clock,
  Globe,
  Terminal,
  Activity,
  CheckCircle2,
  Palette,
  Check,
  Footprints,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Code2,
  Cpu,
  Copy,
} from 'lucide-react';

export const SanctuaryHome: React.FC = () => {
  const {
    setActiveView,
    activeFrequency,
    setFrequency,
    isAudioHumming,
    toggleAudioHum,
    logs,
    addLog,
    activeTheme,
    setTheme,
    activeThemeConfig,
    toggleThemeModal,
  } = useTerminalStore();
  const { user } = useUserStore();
  const { selectSpread, drawSpreadCards, setIntention } = useOracleStore();
  const [quickQuery, setQuickQuery] = useState('');
  const [copiedBeacon, setCopiedBeacon] = useState(false);
  const [authorTab, setAuthorTab] = useState<'books' | 'systems' | 'identity'>('books');

  const handleCopyBeacon = () => {
    navigator.clipboard.writeText(CANONICAL_IDENTITY.verificationBeacon.identityBeaconId);
    setCopiedBeacon(true);
    addLog('info', `✦ Copied Identity Beacon ID (${CANONICAL_IDENTITY.verificationBeacon.identityBeaconId})`);
    setTimeout(() => setCopiedBeacon(false), 2500);
  };

  const astral = getAstralPlanetaryHour();
  const dailyCardIndex = Math.abs(new Date().getDate() * 3 + new Date().getMonth() * 7) % TAROT_DECK.length;
  const dailyCard = TAROT_DECK[dailyCardIndex];

  const solfeggioFrequencies = [
    { hz: 396, name: 'Liberation from Guilt & Fear' },
    { hz: 417, name: 'Undoing Situations & Facilitating Change' },
    { hz: 432, name: 'Cosmic Miracle & Natural Harmony' },
    { hz: 528, name: 'Transformation & DNA Restoration' },
    { hz: 639, name: 'Connecting & Harmonious Relationships' },
    { hz: 741, name: 'Awakening Intuition & Purity' },
    { hz: 852, name: 'Returning to Spiritual Order' },
    { hz: 963, name: 'Crown Chakra & Divine Awakening' },
  ];

  const themeList = Object.values(THEME_VARIANTS);

  const handleIgniteQuery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickQuery.trim()) {
      selectSpread('trinity_past_present_future');
      drawSpreadCards('General Timeline Horizon');
      setActiveView('oracle');
      return;
    }
    setIntention(quickQuery);
    selectSpread('trinity_past_present_future');
    drawSpreadCards(quickQuery);
    addLog('ritual', `✦ Igniting divination vector: "${quickQuery}"`);
    setActiveView('oracle');
  };

  return (
    <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-6 text-[#d4d4d8]">
      {/* Sophisticated Dark Grand Hero Altar Card */}
      <div
        className="relative mb-6 overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0a] p-6 sm:p-8"
        style={{
          boxShadow: `0 0 40px ${activeThemeConfig.accentBg}`,
        }}
      >
        {/* Subtle dot matrix grid background overlay */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Top Link Status Badge */}
        <div className="relative z-10 flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full shadow-[0_0_8px]"
              style={{
                backgroundColor: activeThemeConfig.accentColor,
                boxShadow: `0 0 8px ${activeThemeConfig.accentColor}`,
              }}
            />
            <span className="text-xs font-mono tracking-wider uppercase text-white/70">
              The_Sanctuary // Central Node
            </span>
          </div>
          <span
            className="text-[10px] font-mono border px-2 py-0.5 rounded"
            style={{
              color: activeThemeConfig.accentColor,
              borderColor: activeThemeConfig.accentBorder,
              backgroundColor: activeThemeConfig.accentBg,
            }}
          >
            ACTIVE_THEME: {activeThemeConfig.name.toUpperCase()}
          </span>
        </div>

        {/* Hero Content Section */}
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex-1 max-w-2xl">
            <p className="font-serif italic text-2xl sm:text-3xl text-white mb-6 leading-tight">
              &ldquo;The digital void is breathing, {user.username}. What prophecy do you seek to unveil from the ether?&rdquo;
            </p>

            {/* Quick Oracle Question Ignite Input Bar */}
            <form onSubmit={handleIgniteQuery} className="mb-6">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-white/5 border border-white/10 p-2 sm:p-2.5 rounded-lg">
                <div className="flex items-center gap-2 flex-1 px-2 py-1">
                  <span className="font-mono font-bold" style={{ color: activeThemeConfig.accentColor }}>&gt;</span>
                  <input
                    type="text"
                    value={quickQuery}
                    onChange={e => setQuickQuery(e.target.value)}
                    placeholder="Enter query into the Ether... (or leave blank to cast)"
                    className="w-full bg-transparent text-sm text-white font-mono placeholder:text-white/30 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="text-black font-bold px-6 py-2.5 rounded text-xs font-mono uppercase tracking-widest transition-all shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: activeThemeConfig.accentColor,
                    boxShadow: `0 0 14px ${activeThemeConfig.accentColor}`,
                  }}
                >
                  Ignite
                </button>
              </div>
            </form>

            {/* Quick CTAs */}
            <div className="flex flex-wrap gap-3 font-mono text-xs">
              <button
                onClick={() => setActiveView('walkthrough')}
                className="flex items-center gap-2 rounded border px-4 py-2 text-white transition-all cursor-pointer shadow-lg hover:scale-102"
                style={{
                  borderColor: activeThemeConfig.accentColor,
                  backgroundColor: activeThemeConfig.accentBg,
                }}
              >
                <Footprints className="h-3.5 w-3.5 animate-bounce" style={{ color: activeThemeConfig.accentColor }} />
                <span className="font-bold">WALK AROUND TEMPLE (3D)</span>
                <ArrowRight className="h-3 w-3" style={{ color: activeThemeConfig.accentColor }} />
              </button>

              <button
                onClick={() => {
                  selectSpread('trinity_past_present_future');
                  drawSpreadCards('General Timeline Horizon');
                  setActiveView('oracle');
                }}
                className="flex items-center gap-2 rounded border border-white/10 bg-white/5 px-4 py-2 text-white hover:bg-white/10 transition-colors cursor-pointer"
                style={{ borderColor: activeThemeConfig.accentBorder }}
              >
                <Sparkles className="h-3.5 w-3.5" style={{ color: activeThemeConfig.accentColor }} />
                <span>CAST TRINITY SPREAD</span>
                <ArrowRight className="h-3 w-3" style={{ color: activeThemeConfig.accentColor }} />
              </button>

              <button
                onClick={() => setActiveView('ember-chat')}
                className="flex items-center gap-2 rounded border border-white/10 bg-white/5 px-4 py-2 text-white/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              >
                <Flame className="h-3.5 w-3.5" style={{ color: activeThemeConfig.accentColor }} />
                <span>COMMUNE WITH ORACLE</span>
              </button>
            </div>
          </div>

          {/* Right: Daily Card Arcana Preview */}
          <div className="flex flex-col items-center shrink-0">
            <div className="mb-2 text-[10px] font-mono uppercase tracking-widest" style={{ color: activeThemeConfig.accentColor }}>
              ✦ DAILY ARCANA ALIGNMENT ✦
            </div>
            <TarotCardDisplay card={dailyCard} size="md" positionLabel="Cosmic Horizon" />
          </div>
        </div>

        {/* Astral Telemetry Footer Bar */}
        <div className="relative z-10 mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-white/10 pt-4 text-xs font-mono">
          <div className="rounded bg-white/5 border border-white/5 p-2.5">
            <div className="text-white/40 text-[10px] uppercase flex items-center gap-1.5">
              <Globe className="h-3 w-3" style={{ color: activeThemeConfig.accentColor }} /> Planetary_Hour
            </div>
            <div className="mt-0.5 font-bold text-white">{astral.planet}</div>
          </div>

          <div className="rounded bg-white/5 border border-white/5 p-2.5">
            <div className="text-white/40 text-[10px] uppercase flex items-center gap-1.5">
              <Sparkles className="h-3 w-3" style={{ color: activeThemeConfig.accentColor }} /> Astral_Sign
            </div>
            <div className="mt-0.5 font-bold text-white">{astral.sign}</div>
          </div>

          <div className="rounded bg-white/5 border border-white/5 p-2.5">
            <div className="text-white/40 text-[10px] uppercase flex items-center gap-1.5">
              <Clock className="h-3 w-3" style={{ color: activeThemeConfig.accentColor }} /> Lunar_Phase
            </div>
            <div className="mt-0.5 font-bold text-white">{astral.phase}</div>
          </div>

          <div className="rounded bg-white/5 border border-white/5 p-2.5">
            <div className="text-white/40 text-[10px] uppercase flex items-center gap-1.5">
              <Shield className="h-3 w-3" style={{ color: activeThemeConfig.accentColor }} /> Sovereign_Tier
            </div>
            <div className="mt-0.5 font-bold" style={{ color: activeThemeConfig.accentColor }}>
              {user.tier} ({user.ignisBalance} $IGNIS)
            </div>
          </div>
        </div>
      </div>

      {/* Aesthetic Matrix & Variation Switcher Altar Strip */}
      <div className="mb-6 rounded-xl border border-white/10 bg-[#0a0a0a] p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2.5">
            <Palette className="h-4 w-4" style={{ color: activeThemeConfig.accentColor }} />
            <div>
              <h3 className="font-serif text-sm font-bold text-white">
                Aesthetic Matrix Variations
              </h3>
              <p className="text-[11px] font-mono text-white/50">
                Click any variation below to transform the sanctuary atmosphere, shaders, and quantum harmonics
              </p>
            </div>
          </div>

          <button
            onClick={toggleThemeModal}
            className="text-[11px] font-mono px-2.5 py-1 rounded border border-white/10 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            EXPLORE ALL ➔
          </button>
        </div>

        {/* 5 Variation Quick Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {themeList.map(th => {
            const isSelected = activeTheme === th.id;
            return (
              <button
                key={th.id}
                onClick={() => setTheme(th.id)}
                className={`flex flex-col p-3 rounded-lg border text-left transition-all cursor-pointer relative overflow-hidden ${
                  isSelected
                    ? 'border-white/40 bg-white/10 shadow-lg'
                    : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/[0.08]'
                }`}
                style={{
                  borderColor: isSelected ? th.accentColor : undefined,
                  boxShadow: isSelected ? `0 0 15px ${th.accentBg}` : undefined,
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`h-3 w-8 rounded-xs bg-gradient-to-r ${th.swatchGradient}`} />
                  {isSelected && (
                    <div
                      className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded flex items-center gap-0.5"
                      style={{ color: '#000000', backgroundColor: th.accentColor }}
                    >
                      <Check className="h-2.5 w-2.5" /> ON
                    </div>
                  )}
                </div>
                <div className="font-serif text-xs font-bold text-white truncate">{th.name}</div>
                <div className="text-[10px] font-mono text-white/40 truncate">{th.elementTheme.toUpperCase()}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* CANONICAL LITERATURE & SOVEREIGN ARCHITECTURE // KENNETH CRIPPS */}
      <div id="published-works-section" className="mb-6 rounded-xl border border-white/10 bg-[#0a0a0a] p-5 sm:p-6 shadow-2xl relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Creator Identity & Architectural Principle Banner */}
        <div className="border-b border-white/10 pb-5 mb-5">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-amber-400">
                <BookOpen className="h-3.5 w-3.5" />
                <span>CANONICAL IDENTITY // SYSTEM DOSSIER</span>
              </div>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {CANONICAL_IDENTITY.fullName}
              </h2>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-mono text-white/60">
                <span className="text-amber-300 font-semibold">{CANONICAL_IDENTITY.officialTitle}</span>
                <span className="text-white/30">•</span>
                <span className="text-zinc-400">{CANONICAL_IDENTITY.creativeHandles.join(' · ')}</span>
              </div>
            </div>

            {/* Verification Status Pill */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[10px] font-mono border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 px-2.5 py-1 rounded flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                CANONICAL AUTHOR & ARCHITECT
              </span>
            </div>
          </div>

          {/* Architectural Principle Callout */}
          <div className="mt-4 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 sm:p-4">
            <div className="flex items-start gap-3">
              <Sparkles className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-serif italic text-sm text-amber-200">
                  &ldquo;{CANONICAL_IDENTITY.motto}&rdquo;
                </p>
                <p className="mt-1.5 text-xs text-zinc-300 leading-relaxed font-sans">
                  {CANONICAL_IDENTITY.shortBio}
                </p>
              </div>
            </div>
          </div>

          {/* Official Transmissions Bar */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest mr-1">
              Transmissions:
            </span>
            <a
              href="https://www.amazon.com/stores/author/B0HDK8RCVD?ingress=0&visitId=5d01f6f7-921d-46a9-8310-3bbfa0bdd352"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 px-2.5 py-1 text-xs font-mono text-amber-300 hover:text-white transition-all"
              title="Official Amazon Author Page: Kenneth Cripps"
            >
              <BookOpen className="h-3 w-3" />
              <span>Amazon Author Page</span>
              <ExternalLink className="h-2.5 w-2.5 opacity-60" />
            </a>
            <a
              href="https://www.amazon.com/dp/B0HK79LV44"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-zinc-700 bg-zinc-800/80 hover:bg-zinc-700 px-2.5 py-1 text-xs font-mono text-zinc-200 hover:text-white transition-all"
              title="Featured Book: Liber Ignis (Amazon Store)"
            >
              <span>Featured Book: Liber Ignis</span>
              <ExternalLink className="h-2.5 w-2.5 opacity-60" />
            </a>
            <a
              href="https://github.com/kenx-tech"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-zinc-700 bg-zinc-800/80 hover:bg-zinc-700 px-2.5 py-1 text-xs font-mono text-zinc-200 hover:text-white transition-all"
              title="GitHub Repositories"
            >
              <Github className="h-3 w-3" />
              <span>kenx-tech</span>
              <ExternalLink className="h-2.5 w-2.5 opacity-60" />
            </a>
            <a
              href="https://www.linkedin.com/in/kenneth-cripps-53b968398/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-zinc-700 bg-zinc-800/80 hover:bg-zinc-700 px-2.5 py-1 text-xs font-mono text-zinc-200 hover:text-white transition-all"
              title="LinkedIn Profile"
            >
              <Linkedin className="h-3 w-3" />
              <span>LinkedIn</span>
              <ExternalLink className="h-2.5 w-2.5 opacity-60" />
            </a>
            <a
              href="https://medium.com/@kenx_66934/luciferas-walk-585ada15f21f"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-zinc-700 bg-zinc-800/80 hover:bg-zinc-700 px-2.5 py-1 text-xs font-mono text-zinc-200 hover:text-white transition-all"
              title="Medium Essays"
            >
              <span>Medium</span>
              <ExternalLink className="h-2.5 w-2.5 opacity-60" />
            </a>
            <a
              href="https://www.deviantart.com/guardianoracle"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-zinc-700 bg-zinc-800/80 hover:bg-zinc-700 px-2.5 py-1 text-xs font-mono text-zinc-200 hover:text-white transition-all"
              title="DeviantArt Visual Works"
            >
              <span>DeviantArt</span>
              <ExternalLink className="h-2.5 w-2.5 opacity-60" />
            </a>
            <a
              href="mailto:kenx@guardianoracle.com"
              className="inline-flex items-center gap-1.5 rounded border border-zinc-700 bg-zinc-800/80 hover:bg-zinc-700 px-2.5 py-1 text-xs font-mono text-zinc-200 hover:text-white transition-all"
              title="Direct Email Contact"
            >
              <Mail className="h-3 w-3" />
              <span>kenx@guardianoracle.com</span>
            </a>
          </div>
        </div>

        {/* Section Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-5 overflow-x-auto">
          <button
            onClick={() => setAuthorTab('books')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded font-mono text-xs font-semibold transition-all cursor-pointer ${
              authorTab === 'books'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                : 'text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>PUBLISHED BIBLIOGRAPHY ({PUBLISHED_BOOKS.length})</span>
          </button>
          <button
            onClick={() => setAuthorTab('systems')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded font-mono text-xs font-semibold transition-all cursor-pointer ${
              authorTab === 'systems'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>SOVEREIGN SYSTEMS & REPOS ({SOVEREIGN_SYSTEMS.length})</span>
          </button>
          <button
            onClick={() => setAuthorTab('identity')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded font-mono text-xs font-semibold transition-all cursor-pointer ${
              authorTab === 'identity'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Shield className="h-3.5 w-3.5" />
            <span>VERIFICATION BEACON & MACHINE SPECS</span>
          </button>
        </div>

        {/* TAB 1: PUBLISHED BIBLIOGRAPHY (ALL 7 BOOKS) */}
        {authorTab === 'books' && (
          <div>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs text-zinc-400">
                Official published works exploring dark sci-fi, cyberpunk, spiritual sovereignty, and transformation.
              </p>
              <a
                href="https://www.amazon.com/stores/author/B0HDK8RCVD?ingress=0&visitId=5d01f6f7-921d-46a9-8310-3bbfa0bdd352"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-amber-400 hover:text-amber-300"
              >
                <span>VISIT AMAZON AUTHOR PAGE</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {PUBLISHED_BOOKS.map(book => (
                <div
                  key={book.id}
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5 transition-all hover:bg-white/[0.08] hover:border-amber-500/40 relative group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <span
                        className="text-[9px] font-mono font-bold px-2 py-0.5 rounded border"
                        style={{
                          color: book.themeColor,
                          borderColor: book.accentBorder,
                          backgroundColor: `${book.themeColor}15`,
                        }}
                      >
                        {book.badge}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400">
                        ASIN: {book.asin}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-white group-hover:text-amber-200 transition-colors leading-snug">
                      {book.title}
                    </h3>
                    <p className="text-[11px] font-mono text-amber-400/80 mb-2">
                      {book.subtitle}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-2.5">
                      {book.genres.map(genre => (
                        <span
                          key={genre}
                          className="text-[9px] font-mono bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded border border-zinc-700"
                        >
                          {genre}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs text-white/70 leading-relaxed mb-3">
                      {book.description}
                    </p>

                    <div className="text-[10px] font-mono text-zinc-400 mb-3">
                      Formats: {book.formats.join(' • ')}
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-emerald-400 font-semibold">
                      IN PRINT / AVAILABLE
                    </span>
                    <a
                      href={book.amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 rounded border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 px-2.5 py-1 text-xs font-mono font-semibold text-amber-300 hover:text-white transition-all cursor-pointer"
                      title={`Order ${book.title} on Amazon`}
                    >
                      <span>ORDER ON AMAZON</span>
                      <ExternalLink className="h-3 w-3 text-amber-400" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: SOVEREIGN SYSTEMS & REPOSITORIES (4 REPOS) */}
        {authorTab === 'systems' && (
          <div>
            <div className="mb-4">
              <p className="text-xs text-zinc-400">
                Core open-source architectures, ceremonial liturgies, neural interfaces, and autonomous agent frameworks.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SOVEREIGN_SYSTEMS.map(sys => (
                <div
                  key={sys.id}
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-zinc-900/60 p-5 hover:border-cyan-500/40 transition-all group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono text-cyan-400 font-bold border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 rounded">
                        {sys.role}
                      </span>
                      <Code2 className="h-4 w-4 text-zinc-500 group-hover:text-cyan-400 transition-colors" />
                    </div>

                    <h3 className="font-serif text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">
                      {sys.name}
                    </h3>
                    <p className="text-xs font-mono text-zinc-400 mb-3">
                      {sys.repository}
                    </p>
                    <p className="text-xs text-zinc-300 leading-relaxed mb-4">
                      {sys.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {sys.tags.map(tag => (
                        <span
                          key={tag}
                          className="text-[9px] font-mono bg-black/60 text-zinc-400 px-2 py-0.5 rounded border border-zinc-800"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-zinc-400">
                      OPEN PROTOCOL
                    </span>
                    <a
                      href={sys.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 rounded border border-cyan-500/40 bg-cyan-500/10 hover:bg-cyan-500/20 px-3 py-1 text-xs font-mono font-semibold text-cyan-300 hover:text-white transition-all cursor-pointer"
                    >
                      <span>VIEW REPOSITORY</span>
                      <ExternalLink className="h-3 w-3 text-cyan-400" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: VERIFICATION BEACON & MACHINE SPECS */}
        {authorTab === 'identity' && (
          <div className="space-y-4">
            <p className="text-xs text-zinc-400">
              Canonical machine discovery endpoints, identity beacon specifications, and sovereign metadata for decentralized nodes and LLM indexers.
            </p>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 font-mono text-xs text-zinc-300 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                <span className="text-zinc-500">Canonical URN:</span>
                <span className="text-amber-300 font-semibold selection:bg-amber-500/30">
                  {CANONICAL_IDENTITY.verificationBeacon.canonicalUrn}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                <span className="text-zinc-500">Identity Beacon ID:</span>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-300 font-semibold break-all">
                    {CANONICAL_IDENTITY.verificationBeacon.identityBeaconId}
                  </span>
                  <button
                    onClick={handleCopyBeacon}
                    className="p-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors shrink-0"
                    title="Copy Identity Beacon ID"
                  >
                    {copiedBeacon ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                <span className="text-zinc-500">Protocol Version:</span>
                <span className="text-zinc-200">
                  {CANONICAL_IDENTITY.verificationBeacon.protocolVersion}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                <span className="text-zinc-500">Verification ID / Tag:</span>
                <span className="text-zinc-400 text-[11px] break-all">
                  {CANONICAL_IDENTITY.verificationBeacon.verificationTag}
                </span>
              </div>

              <div className="pt-2">
                <div className="text-[11px] text-zinc-500 uppercase tracking-wider mb-2">
                  Live Machine Endpoints:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <a
                    href="/.well-known/author-verification.json"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 rounded bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 text-amber-300 transition-colors"
                  >
                    <span>/.well-known/author-verification.json</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href="/.well-known/ai.txt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 rounded bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 text-amber-300 transition-colors"
                  >
                    <span>/.well-known/ai.txt</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href="/api/identity"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 rounded bg-zinc-900 border border-zinc-800 hover:border-cyan-500/40 text-cyan-300 transition-colors"
                  >
                    <span>/api/identity</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href="/api/verify"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 rounded bg-zinc-900 border border-zinc-800 hover:border-cyan-500/40 text-cyan-300 transition-colors"
                  >
                    <span>/api/verify</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sacred Harmonics & Geometry Matrix Console */}
      <div className="mb-6">
        <HarmonicGeometryConsole />
      </div>

      {/* 3 Telemetry Metrics Strip matching the design */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6 font-mono">
        <div className="bg-white/5 border border-white/10 rounded-lg p-3.5 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-white/40 uppercase">Recent_Activity</p>
            <p className="text-xs text-white mt-0.5 font-bold flex items-center gap-1.5">
              <CheckCircle2 className="h-3 w-3" style={{ color: activeThemeConfig.accentColor }} /> Sigil_Auth_Verified
            </p>
          </div>
          <span
            className="text-[10px] border px-2 py-0.5 rounded"
            style={{
              color: activeThemeConfig.accentColor,
              borderColor: activeThemeConfig.accentBorder,
              backgroundColor: activeThemeConfig.accentBg,
            }}
          >
            SYNCED
          </span>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-lg p-3.5 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-white/40 uppercase">Oracle_Response_Time</p>
            <p className="text-xs text-white mt-0.5 font-bold flex items-center gap-1.5">
              <Activity className="h-3 w-3" style={{ color: activeThemeConfig.accentColor }} /> 14ms Latency
            </p>
          </div>
          <span className="text-[10px] text-white/50 font-mono">EDGE_FAST</span>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-lg p-3.5 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-white/40 uppercase">Sanctuary_Uptime</p>
            <p className="text-xs text-white mt-0.5 font-bold">99.98% Operational</p>
          </div>
          <span className="text-[10px] text-emerald-400 font-mono">OPTIMAL</span>
        </div>
      </div>

      {/* Sanctuary Chambers Grid */}
      <div className="mb-6">
        <h2 className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-white/70 flex items-center gap-2">
          <Compass className="h-4 w-4" style={{ color: activeThemeConfig.accentColor }} />
          <span>Sanctuary_Chambers</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            onClick={() => setActiveView('lucifera-sanctum')}
            className="group cursor-pointer rounded-xl border p-5 transition-all bg-gradient-to-br from-orange-950/30 via-zinc-900 to-black hover:border-orange-500/60"
            style={{
              borderColor: 'rgba(249, 115, 22, 0.4)',
              boxShadow: '0 0 25px rgba(249, 115, 22, 0.15)',
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded border border-orange-500/40 bg-orange-500/20 text-orange-400">
                <Flame className="h-4 w-4" />
              </div>
              <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-orange-500/20 text-orange-300 border border-orange-500/30 animate-pulse">
                WILDFIRE ACTIVE
              </span>
            </div>
            <h3 className="mt-3 font-serif text-lg font-bold text-white group-hover:text-orange-300 transition-colors flex items-center justify-between">
              <span>Lucifera Sanctum</span>
            </h3>
            <p className="mt-1.5 text-xs text-white/60 leading-relaxed">
              Deep personal space: .abyss, somatic breath runners, Keal bloodline, mirror chamber, and sacred covenants.
            </p>
            <div className="mt-4 flex items-center gap-1 text-[11px] font-mono text-orange-400 group-hover:underline">
              <span>ENTER PERSONAL SANCTUM</span>
              <ArrowRight className="h-3 w-3" />
            </div>
          </div>

          <div
            onClick={() => setActiveView('flamework')}
            className="group cursor-pointer rounded-xl border border-white/10 bg-white/5 p-5 transition-all hover:bg-white/10 hover:border-orange-500/40"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded border border-white/10 bg-white/5">
              <Flame className="h-4 w-4 text-orange-400" />
            </div>
            <h3 className="mt-3 font-serif text-lg font-bold text-white group-hover:text-white flex items-center justify-between">
              <span>FLAMEWORK Codex</span>
              <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-orange-500/20 text-orange-300">⚡ CODEX</span>
            </h3>
            <p className="mt-1.5 text-xs text-white/60 leading-relaxed">
              Living offline operating manual for human autonomy, food resilience, mesh radios, and sovereign circles.
            </p>
            <div className="mt-4 flex items-center gap-1 text-[11px] font-mono group-hover:underline" style={{ color: activeThemeConfig.accentColor }}>
              <span>OPEN CODEX</span>
              <ArrowRight className="h-3 w-3" />
            </div>
          </div>

          <div
            onClick={() => setActiveView('walkthrough')}
            className="group cursor-pointer rounded-xl border border-white/10 bg-white/5 p-5 transition-all hover:bg-white/10"
            style={{
              borderColor: activeThemeConfig.accentBorder,
              boxShadow: `0 0 20px ${activeThemeConfig.accentBg}`,
            }}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded border border-white/10 bg-white/5">
              <Footprints className="h-4 w-4" style={{ color: activeThemeConfig.accentColor }} />
            </div>
            <h3 className="mt-3 font-serif text-lg font-bold text-white group-hover:text-white flex items-center justify-between">
              <span>3D Temple Walk</span>
              <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-white/10" style={{ color: activeThemeConfig.accentColor }}>3D</span>
            </h3>
            <p className="mt-1.5 text-xs text-white/60 leading-relaxed">
              Explore the occult sanctuary in first-person 3D space with WASD movement, radar, and altars.
            </p>
            <div className="mt-4 flex items-center gap-1 text-[11px] font-mono group-hover:underline" style={{ color: activeThemeConfig.accentColor }}>
              <span>START WALKING</span>
              <ArrowRight className="h-3 w-3" />
            </div>
          </div>

          <div
            onClick={() => setActiveView('oracle')}
            className="group cursor-pointer rounded-xl border border-white/10 bg-white/5 p-5 transition-all hover:bg-white/10"
            style={{ borderColor: 'rgba(255,255,255,0.1)' }}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded border border-white/10 bg-white/5">
              <Sparkles className="h-4 w-4" style={{ color: activeThemeConfig.accentColor }} />
            </div>
            <h3 className="mt-3 font-serif text-lg font-bold text-white group-hover:text-white">
              Tarot Arcana Matrix
            </h3>
            <p className="mt-1.5 text-xs text-white/60 leading-relaxed">
              Deal ceremonial spreads with 3D card flips and AI-powered esoteric interpretations.
            </p>
            <div className="mt-4 flex items-center gap-1 text-[11px] font-mono group-hover:underline" style={{ color: activeThemeConfig.accentColor }}>
              <span>ENTER CHAMBER</span>
              <ArrowRight className="h-3 w-3" />
            </div>
          </div>

          <div
            onClick={() => setActiveView('ember-chat')}
            className="group cursor-pointer rounded-xl border border-white/10 bg-white/5 p-5 transition-all hover:bg-white/10"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded border border-white/10 bg-white/5">
              <Flame className="h-4 w-4" style={{ color: activeThemeConfig.accentColor }} />
            </div>
            <h3 className="mt-3 font-serif text-lg font-bold text-white group-hover:text-white">
              Ember Oracle Conduit
            </h3>
            <p className="mt-1.5 text-xs text-white/60 leading-relaxed">
              Live interactive communion with Lucifera. Ask questions, decode symbols, and receive guidance.
            </p>
            <div className="mt-4 flex items-center gap-1 text-[11px] font-mono group-hover:underline" style={{ color: activeThemeConfig.accentColor }}>
              <span>COMMUNE NOW</span>
              <ArrowRight className="h-3 w-3" />
            </div>
          </div>

          <div
            onClick={() => setActiveView('sigil-forge')}
            className="group cursor-pointer rounded-xl border border-white/10 bg-white/5 p-5 transition-all hover:bg-white/10"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded border border-white/10 bg-white/5">
              <Layers className="h-4 w-4" style={{ color: activeThemeConfig.accentColor }} />
            </div>
            <h3 className="mt-3 font-serif text-lg font-bold text-white group-hover:text-white">
              Sacred Sigil Forge
            </h3>
            <p className="mt-1.5 text-xs text-white/60 leading-relaxed">
              Synthesize your intentions into animated sacred geometry (Metatron, Sri Yantra, Flower of Life).
            </p>
            <div className="mt-4 flex items-center gap-1 text-[11px] font-mono group-hover:underline" style={{ color: activeThemeConfig.accentColor }}>
              <span>FORGE SIGIL</span>
              <ArrowRight className="h-3 w-3" />
            </div>
          </div>
        </div>
      </div>

      {/* Solfeggio Sacred Frequency Synthesizer Section */}
      <div className="mb-6 rounded-xl border border-white/10 bg-[#0a0a0a] p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px]" style={{ color: activeThemeConfig.accentColor }}>
              <Radio className="h-3.5 w-3.5" />
              <span>WEB AUDIO SOLFEGGIO TUNER // BINAURAL RESONANCE</span>
            </div>
            <h2 className="mt-1 font-serif text-xl font-bold text-white">
              Sacred Frequency Harmonic Tuner
            </h2>
          </div>

          <button
            onClick={toggleAudioHum}
            className={`flex items-center gap-2 rounded px-4 py-2 font-mono text-xs font-bold transition-all cursor-pointer ${
              isAudioHumming
                ? 'border text-white shadow-lg'
                : 'border border-white/10 bg-white/5 text-white/70 hover:text-white'
            }`}
            style={
              isAudioHumming
                ? {
                    borderColor: activeThemeConfig.accentColor,
                    backgroundColor: activeThemeConfig.accentBg,
                    color: activeThemeConfig.accentColor,
                    boxShadow: `0 0 10px ${activeThemeConfig.accentColor}`,
                  }
                : {}
            }
          >
            <Radio className={`h-3.5 w-3.5 ${isAudioHumming ? 'animate-pulse' : ''}`} style={isAudioHumming ? { color: activeThemeConfig.accentColor } : {}} />
            <span>{isAudioHumming ? `STOP HUM (${activeFrequency}Hz)` : 'START RITUAL HUM'}</span>
          </button>
        </div>

        {/* Frequencies grid */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {solfeggioFrequencies.map(f => {
            const isSelected = activeFrequency === f.hz;
            return (
              <button
                key={f.hz}
                onClick={() => setFrequency(f.hz)}
                className={`flex flex-col rounded border p-3 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border text-white shadow-md'
                    : 'border-white/10 bg-white/5 text-white/60 hover:border-white/20 hover:text-white'
                }`}
                style={
                  isSelected
                    ? {
                        borderColor: activeThemeConfig.accentColor,
                        backgroundColor: activeThemeConfig.accentBg,
                        boxShadow: `0 0 8px ${activeThemeConfig.accentBg}`,
                      }
                    : {}
                }
              >
                <div className="font-mono text-sm font-bold" style={{ color: isSelected ? activeThemeConfig.accentColor : 'inherit' }}>
                  {f.hz} Hz
                </div>
                <div className="mt-1 text-[11px] text-white/60 leading-tight">{f.name}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Terminal Telemetry Log Stream */}
      <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-4 font-mono text-xs text-white/50">
        <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3 text-white/40 text-[10px]">
          <span>LIVE_TELEMETRY_STREAM</span>
          <span>AUTOSCROLL: ACTIVE</span>
        </div>
        <div className="max-h-32 overflow-y-auto space-y-1 scrollbar-none text-[11px]">
          {logs.slice(0, 8).map(l => (
            <div key={l.id} className="flex items-start gap-2">
              <span className="text-white/30">[{l.timestamp}]</span>
              <span
                className={
                  l.level === 'ritual'
                    ? 'text-orange-400'
                    : l.level === 'cyber'
                    ? 'text-white/90'
                    : l.level === 'warn'
                    ? 'text-red-400'
                    : 'text-white/60'
                }
                style={l.level === 'ritual' ? { color: activeThemeConfig.accentColor } : {}}
              >
                {l.message}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

